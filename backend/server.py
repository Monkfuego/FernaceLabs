from fastapi import FastAPI, APIRouter, HTTPException, Request
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import httpx
import razorpay
import bcrypt
import jwt
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import Any, List, Optional
import uuid
from datetime import datetime, timezone, timedelta
from fastapi import Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Email config (Resend HTTP API)
EMAIL_BASE_URL = "https://api.resend.com"
EMAIL_KEY = os.environ.get("RESEND_API_KEY", "")
EMAIL_FROM_NAME = os.environ.get("EMAIL_FROM_NAME", "Fernace Labs Private Ltd")
EMAIL_FROM_ADDRESS = os.environ.get("EMAIL_FROM_ADDRESS", "hello@fernacelabs.com")
INQUIRY_NOTIFICATION_EMAIL = os.environ.get("INQUIRY_NOTIFICATION_EMAIL", "hello@fernacelabs.com")
NOTIFY_EMAILS = [e.strip() for e in INQUIRY_NOTIFICATION_EMAIL.split(",") if e.strip()]

# Razorpay config
RAZORPAY_KEY_ID = os.environ.get("RAZORPAY_KEY_ID", "")
RAZORPAY_KEY_SECRET = os.environ.get("RAZORPAY_KEY_SECRET", "")
razorpay_client = razorpay.Client(auth=(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET))

# Fixed server-side booking fee (INR)
BOOKING_FEE_INR = int(os.environ.get("BOOKING_FEE_INR", "299"))
BOOKING_FEE_PAISE = BOOKING_FEE_INR * 100

# Auth config
JWT_SECRET = os.environ.get("JWT_SECRET", "")
JWT_ALGORITHM = "HS256"
ADMIN_USERNAME = os.environ.get("ADMIN_USERNAME", "admin")
ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD", "admin123")
security = HTTPBearer(auto_error=False)


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain: str, hashed: str) -> bool:
    try:
        return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))
    except Exception:
        return False


def create_access_token(username: str) -> str:
    payload = {
        "sub": username,
        "role": "admin",
        "type": "access",
        "exp": datetime.now(timezone.utc) + timedelta(hours=12),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


async def get_current_admin(credentials: Optional[HTTPAuthorizationCredentials] = Depends(security)) -> dict:
    if credentials is None:
        raise HTTPException(status_code=401, detail="Not authenticated")
    token = credentials.credentials
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "access" or payload.get("role") != "admin":
            raise HTTPException(status_code=401, detail="Invalid token")
        admin = await db.admin_users.find_one({"username": payload["sub"]})
        if not admin:
            raise HTTPException(status_code=401, detail="Admin not found")
        return {"username": admin["username"], "role": "admin"}
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# ==================== MODELS ====================
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class InquiryCreate(BaseModel):
    name: str
    email: EmailStr
    service: str
    message: str
    company: Optional[str] = ""
    budget: Optional[str] = ""


class NewsletterCreate(BaseModel):
    email: EmailStr


class OrderRequest(BaseModel):
    service: str
    name: str
    email: EmailStr
    message: Optional[str] = ""


class VerifyRequest(BaseModel):
    razorpay_order_id: str
    razorpay_payment_id: str
    razorpay_signature: str


class LoginRequest(BaseModel):
    username: str
    password: str


class BlueprintRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    project: dict[str, Any]


class BlueprintInsight(BaseModel):
    model_config = ConfigDict(extra="forbid", strict=True)
    summary: str
    recommended_focus: List[str]
    next_step: str


class BlueprintResponse(BlueprintInsight):
    source: str


# ==================== EMAIL HELPER ====================
async def send_email(recipient_email: str, subject: str, html_content: str, reply_to: Optional[str] = None):
    if not EMAIL_KEY:
        logger.warning("RESEND_API_KEY not set; skipping email send")
        return None
    payload = {
        "to": [recipient_email],
        "subject": subject,
        "html": html_content,
        "from": f"{EMAIL_FROM_NAME} <{EMAIL_FROM_ADDRESS}>",
    }
    if reply_to:
        payload["reply_to"] = [reply_to]
    try:
        async with httpx.AsyncClient(timeout=30) as http_client:
            resp = await http_client.post(
                f"{EMAIL_BASE_URL}/emails",
                headers={"Authorization": f"Bearer {EMAIL_KEY}"},
                json=payload,
            )
        resp.raise_for_status()
        return resp.json().get("id")
    except httpx.HTTPStatusError as e:
        logger.error(f"Email send failed: {e.response.status_code} {e.response.text}")
        return None
    except Exception as e:
        logger.error(f"Email send error: {str(e)}")
        return None


async def notify_owner(subject: str, html: str, reply_to: Optional[str] = None):
    for addr in NOTIFY_EMAILS:
        await send_email(addr, subject, html, reply_to=reply_to)


def owner_inquiry_html(name, email, service, message, company, budget):
    return f"""
    <table width="100%" cellpadding="0" cellspacing="0" style="font-family: Arial, sans-serif; background:#f7f6f3; padding:24px;">
      <tr><td>
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; margin:0 auto; background:#ffffff; border-radius:16px; overflow:hidden;">
          <tr><td style="background:#0a0a0a; padding:24px 32px;">
            <span style="color:#ffffff; font-size:22px; font-weight:700; letter-spacing:-1px;">FERNACE</span>
            <span style="color:#8a8aff; font-size:14px; display:block; margin-top:4px;">New Inquiry Received</span>
          </td></tr>
          <tr><td style="padding:32px;">
            <p style="color:#0a0a0a; font-size:16px; margin:0 0 20px;">You have a new inquiry from your website.</p>
            <table width="100%" cellpadding="8" cellspacing="0" style="font-size:14px; color:#333;">
              <tr><td style="color:#888; width:120px;">Name</td><td style="font-weight:600;">{name}</td></tr>
              <tr><td style="color:#888;">Email</td><td style="font-weight:600;">{email}</td></tr>
              <tr><td style="color:#888;">Service</td><td style="font-weight:600;">{service}</td></tr>
              <tr><td style="color:#888;">Company</td><td>{company or '—'}</td></tr>
              <tr><td style="color:#888;">Budget</td><td>{budget or '—'}</td></tr>
            </table>
            <div style="margin-top:20px; padding:16px; background:#f7f6f3; border-radius:12px;">
              <p style="color:#888; font-size:12px; margin:0 0 6px;">MESSAGE</p>
              <p style="color:#0a0a0a; font-size:15px; margin:0; line-height:1.6;">{message or '—'}</p>
            </div>
          </td></tr>
        </table>
      </td></tr>
    </table>
    """


def visitor_confirmation_html(name, service):
    return f"""
    <table width="100%" cellpadding="0" cellspacing="0" style="font-family: Arial, sans-serif; background:#f7f6f3; padding:24px;">
      <tr><td>
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; margin:0 auto; background:#ffffff; border-radius:16px; overflow:hidden;">
          <tr><td style="background:#0a0a0a; padding:24px 32px;">
            <span style="color:#ffffff; font-size:22px; font-weight:700; letter-spacing:-1px;">FERNACE</span>
          </td></tr>
          <tr><td style="padding:32px;">
            <p style="color:#0a0a0a; font-size:18px; font-weight:600; margin:0 0 16px;">Thank you, {name}!</p>
            <p style="color:#555; font-size:15px; line-height:1.7; margin:0 0 16px;">
              I've received your inquiry about <strong>{service}</strong>. I'll personally review it and get back to you within 24 hours.
            </p>
            <p style="color:#555; font-size:15px; line-height:1.7; margin:0;">
              In the meantime, feel free to explore my work and demos on the website.
            </p>
            <p style="color:#0a0a0a; font-size:15px; margin:24px 0 0;">— Fernace Labs Private Ltd</p>
          </td></tr>
        </table>
      </td></tr>
    </table>
    """


# ==================== BASIC ROUTES ====================
@api_router.get("/")
async def root():
    return {"message": "Fernace Labs API is running"}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks


# ==================== INQUIRIES ====================
def blueprint_fallback(project: dict[str, Any]) -> BlueprintResponse:
    types = project.get("project", {}).get("types", [])
    label = " and ".join(str(item).replace("-", " ") for item in types[:2]) or "digital"
    return BlueprintResponse(
        source="fallback",
        summary=f"A considered {label} build focused on a useful first release.",
        recommended_focus=["Clarify the core user journey", "Ship the smallest meaningful first phase"],
        next_step="Bring this blueprint to a Fernace conversation and we will turn it into a practical plan.",
    )


@api_router.post("/blueprint", response_model=BlueprintResponse)
async def generate_blueprint_insight(payload: BlueprintRequest):
    fallback = blueprint_fallback(payload.project)
    gemini_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not gemini_key:
        return fallback

    prompt = (
        "You are Fernace, a thoughtful digital product studio. Review this project blueprint and "
        "return ONLY valid JSON with exactly these keys: summary (string), recommended_focus (array "
        "of at most 4 short strings), next_step (string). Be specific but do not invent facts. "
        f"Blueprint: {payload.project}"
    )
    endpoint = (
        "https://generativelanguage.googleapis.com/v1beta/models/"
        f"gemini-2.0-flash:generateContent?key={gemini_key}"
    )
    try:
        async with httpx.AsyncClient(timeout=20) as http_client:
            response = await http_client.post(
                endpoint,
                json={
                    "contents":
                       [{"parts": [{"text": prompt}]}],
                    "generationConfig": {
                        "temperature": 0.2,
                        "responseMimeType": "application/json",
                    },
                },
            )
        response.raise_for_status()
        body = response.json()
        text = body["candidates"][0]["content"]["parts"][0]["text"]
        parsed = BlueprintInsight.model_validate_json(text)
        if len(parsed.recommended_focus) > 4:
            parsed = BlueprintInsight(
                summary=parsed.summary,
                recommended_focus=parsed.recommended_focus[:4],
                next_step=parsed.next_step,
            )
        return BlueprintResponse(source="gemini", **parsed.model_dump())
    except Exception as exc:
        logger.warning("Blueprint insight unavailable; using fallback: %s", str(exc))
        return fallback


@api_router.post("/inquiries")
async def create_inquiry(inquiry: InquiryCreate):
    doc = {
        "id": str(uuid.uuid4()),
        "name": inquiry.name,
        "email": inquiry.email,
        "service": inquiry.service,
        "message": inquiry.message,
        "company": inquiry.company,
        "budget": inquiry.budget,
        "created_at": datetime.now(timezone.utc).isoformat(),
        "source": "contact_form",
    }
    await db.inquiries.insert_one(doc)

    # Notify owner + confirm to visitor
    await notify_owner(
        f"New Inquiry: {inquiry.service} — {inquiry.name}",
        owner_inquiry_html(inquiry.name, inquiry.email, inquiry.service,
                           inquiry.message, inquiry.company, inquiry.budget),
        reply_to=inquiry.email,
    )
    await send_email(
        inquiry.email,
        "We received your inquiry — Fernace Labs Private Ltd",
        visitor_confirmation_html(inquiry.name, inquiry.service),
    )
    return {"status": "success", "message": "Inquiry submitted successfully"}


@api_router.post("/newsletter")
async def subscribe_newsletter(payload: NewsletterCreate):
    existing = await db.newsletter.find_one({"email": payload.email})
    if existing:
        return {"status": "success", "message": "Already subscribed"}
    await db.newsletter.insert_one({
        "id": str(uuid.uuid4()),
        "email": payload.email,
        "created_at": datetime.now(timezone.utc).isoformat(),
    })
    return {"status": "success", "message": "Subscribed successfully"}


# ==================== RAZORPAY PAYMENTS ====================
@api_router.post("/payments/create-order")
async def create_order(req: OrderRequest):
    # Amount is fixed server-side (never trust the client)
    try:
        order = razorpay_client.order.create({
            "amount": BOOKING_FEE_PAISE,
            "currency": "INR",
            "payment_capture": 1,
            "notes": {
                "service": req.service,
                "name": req.name,
                "email": req.email,
                "type": "call_booking",
            },
        })
    except Exception as e:
        logger.error(f"Razorpay order create error: {str(e)}")
        raise HTTPException(502, "Could not create payment order")

    await db.payment_transactions.insert_one({
        "order_id": order["id"],
        "service": req.service,
        "name": req.name,
        "email": req.email,
        "message": req.message,
        "amount": BOOKING_FEE_INR,
        "currency": "INR",
        "status": "created",
        "payment_status": "pending",
        "created_at": datetime.now(timezone.utc).isoformat(),
        "updated_at": datetime.now(timezone.utc).isoformat(),
    })
    return {
        "order_id": order["id"],
        "amount": BOOKING_FEE_PAISE,
        "currency": "INR",
        "key_id": RAZORPAY_KEY_ID,
        "booking_fee_inr": BOOKING_FEE_INR,
    }


@api_router.post("/payments/verify")
async def verify_payment(req: VerifyRequest):
    record = await db.payment_transactions.find_one({"order_id": req.razorpay_order_id}, {"_id": 0})
    if not record:
        raise HTTPException(404, "Transaction not found")

    # Verify signature
    try:
        razorpay_client.utility.verify_payment_signature({
            "razorpay_order_id": req.razorpay_order_id,
            "razorpay_payment_id": req.razorpay_payment_id,
            "razorpay_signature": req.razorpay_signature,
        })
    except razorpay.errors.SignatureVerificationError:
        await db.payment_transactions.update_one(
            {"order_id": req.razorpay_order_id},
            {"$set": {"status": "failed", "payment_status": "failed",
                      "updated_at": datetime.now(timezone.utc).isoformat()}},
        )
        raise HTTPException(400, "Payment signature verification failed")

    # Idempotent status flip — only send emails on the first successful verify
    updated = await db.payment_transactions.find_one_and_update(
        {"order_id": req.razorpay_order_id, "payment_status": {"$ne": "paid"}},
        {"$set": {"status": "completed", "payment_status": "paid",
                  "payment_id": req.razorpay_payment_id,
                  "updated_at": datetime.now(timezone.utc).isoformat()}},
    )
    if updated:
        await notify_owner(
            f"PAID Booking (₹{BOOKING_FEE_INR}): {record['service']} — {record['name']}",
            owner_inquiry_html(record['name'], record['email'], record['service'],
                               record.get('message', ''), '', f"Paid ₹{BOOKING_FEE_INR} call booking"),
            reply_to=record['email'],
        )
        await send_email(
            record['email'],
            "Your call is booked — Fernace Labs Private Ltd",
            visitor_confirmation_html(record['name'], record['service']),
        )

    return {"status": "success", "payment_status": "paid", "service": record.get("service")}


@api_router.get("/payments/status/{order_id}")
async def get_payment_status(order_id: str):
    record = await db.payment_transactions.find_one({"order_id": order_id}, {"_id": 0})
    if not record:
        raise HTTPException(404, "Transaction not found")
    return {
        "order_id": record["order_id"],
        "status": record["status"],
        "payment_status": record["payment_status"],
        "service": record.get("service"),
    }


@api_router.post("/webhook/razorpay")
async def razorpay_webhook(request: Request):
    body = await request.body()
    signature = request.headers.get("X-Razorpay-Signature", "")
    webhook_secret = os.environ.get("RAZORPAY_WEBHOOK_SECRET", "")
    if webhook_secret:
        try:
            razorpay_client.utility.verify_webhook_signature(
                body.decode(), signature, webhook_secret
            )
        except Exception as e:
            logger.error(f"Razorpay webhook verification failed: {str(e)}")
            raise HTTPException(400, "Invalid webhook signature")
    return {"status": "ok"}


# ==================== AUTH & ADMIN ====================
@api_router.post("/auth/login")
async def admin_login(payload: LoginRequest):
    admin = await db.admin_users.find_one({"username": payload.username})
    if not admin or not verify_password(payload.password, admin["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid username or password")
    token = create_access_token(admin["username"])
    return {"token": token, "username": admin["username"], "role": "admin"}


@api_router.get("/auth/me")
async def admin_me(admin: dict = Depends(get_current_admin)):
    return admin


@api_router.get("/admin/stats")
async def admin_stats(admin: dict = Depends(get_current_admin)):
    total_inquiries = await db.inquiries.count_documents({})
    total_bookings = await db.payment_transactions.count_documents({})
    paid_bookings = await db.payment_transactions.count_documents({"payment_status": "paid"})
    newsletter_subs = await db.newsletter.count_documents({})
    revenue = paid_bookings * BOOKING_FEE_INR
    return {
        "total_inquiries": total_inquiries,
        "total_bookings": total_bookings,
        "paid_bookings": paid_bookings,
        "newsletter_subscribers": newsletter_subs,
        "revenue_inr": revenue,
    }


@api_router.get("/admin/inquiries")
async def admin_inquiries(admin: dict = Depends(get_current_admin)):
    items = await db.inquiries.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return items


@api_router.get("/admin/bookings")
async def admin_bookings(admin: dict = Depends(get_current_admin)):
    items = await db.payment_transactions.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return items


@api_router.get("/admin/newsletter")
async def admin_newsletter(admin: dict = Depends(get_current_admin)):
    items = await db.newsletter.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return items


# Include the router in the main app
app.include_router(api_router)


@app.on_event("startup")
async def seed_admin():
    if not JWT_SECRET:
        logger.warning("JWT_SECRET not set — admin auth disabled")
        return
    existing = await db.admin_users.find_one({"username": ADMIN_USERNAME})
    if existing is None:
        await db.admin_users.insert_one({
            "username": ADMIN_USERNAME,
            "password_hash": hash_password(ADMIN_PASSWORD),
            "role": "admin",
            "created_at": datetime.now(timezone.utc).isoformat(),
        })
        logger.info(f"Seeded admin user: {ADMIN_USERNAME}")
    elif not verify_password(ADMIN_PASSWORD, existing["password_hash"]):
        await db.admin_users.update_one(
            {"username": ADMIN_USERNAME},
            {"$set": {"password_hash": hash_password(ADMIN_PASSWORD)}},
        )
        logger.info("Updated admin password from env")

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
