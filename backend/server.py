from fastapi import FastAPI, APIRouter, HTTPException, Request
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import httpx
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone

from emergentintegrations.payments.stripe.checkout import (
    StripeCheckout,
    CheckoutSessionRequest,
    CheckoutSessionResponse,
    CheckoutStatusResponse,
)


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Email config (Emergent managed Resend)
EMAIL_BASE_URL = "https://integrations.emergentagent.com"
EMAIL_KEY = os.environ.get("EMERGENT_EMAIL_KEY", "")
EMAIL_FROM_NAME = os.environ.get("EMAIL_FROM_NAME", "Rexx")
INQUIRY_NOTIFICATION_EMAIL = os.environ.get("INQUIRY_NOTIFICATION_EMAIL", "hello@rexx.dev")

# Stripe config (Flow B - shared test sandbox / BYOK)
STRIPE_API_KEY = os.environ.get("STRIPE_API_KEY", "sk_test_emergent")

# Fixed server-side booking fee ($5 flat for all services)
BOOKING_FEE_USD = 5.0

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


class CheckoutRequest(BaseModel):
    service: str
    origin_url: str
    # Inquiry details captured with the booking
    name: str
    email: EmailStr
    message: Optional[str] = ""


# ==================== EMAIL HELPER ====================
async def send_email(recipient_email: str, subject: str, html_content: str, reply_to: Optional[str] = None):
    if not EMAIL_KEY:
        logger.warning("EMERGENT_EMAIL_KEY not set; skipping email send")
        return None
    payload = {
        "to": [recipient_email],
        "subject": subject,
        "html": html_content,
        "from_name": EMAIL_FROM_NAME,
    }
    if reply_to:
        payload["contact_email"] = reply_to
    try:
        async with httpx.AsyncClient(timeout=30) as http_client:
            resp = await http_client.post(
                f"{EMAIL_BASE_URL}/api/v1/email/send",
                headers={"X-Email-Key": EMAIL_KEY},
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


def owner_inquiry_html(name, email, service, message, company, budget):
    return f"""
    <table width="100%" cellpadding="0" cellspacing="0" style="font-family: Arial, sans-serif; background:#f7f6f3; padding:24px;">
      <tr><td>
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; margin:0 auto; background:#ffffff; border-radius:16px; overflow:hidden;">
          <tr><td style="background:#0a0a0a; padding:24px 32px;">
            <span style="color:#ffffff; font-size:22px; font-weight:700; letter-spacing:-1px;">REXX</span>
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
            <span style="color:#ffffff; font-size:22px; font-weight:700; letter-spacing:-1px;">REXX</span>
          </td></tr>
          <tr><td style="padding:32px;">
            <p style="color:#0a0a0a; font-size:18px; font-weight:600; margin:0 0 16px;">Thank you, {name}!</p>
            <p style="color:#555; font-size:15px; line-height:1.7; margin:0 0 16px;">
              I've received your inquiry about <strong>{service}</strong>. I'll personally review it and get back to you within 24 hours.
            </p>
            <p style="color:#555; font-size:15px; line-height:1.7; margin:0;">
              In the meantime, feel free to explore my work and demos on the website.
            </p>
            <p style="color:#0a0a0a; font-size:15px; margin:24px 0 0;">— Rexx (Subro Ghose)</p>
          </td></tr>
        </table>
      </td></tr>
    </table>
    """


# ==================== BASIC ROUTES ====================
@api_router.get("/")
async def root():
    return {"message": "Rexx API is running"}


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
    await send_email(
        INQUIRY_NOTIFICATION_EMAIL,
        f"New Inquiry: {inquiry.service} — {inquiry.name}",
        owner_inquiry_html(inquiry.name, inquiry.email, inquiry.service,
                           inquiry.message, inquiry.company, inquiry.budget),
        reply_to=inquiry.email,
    )
    await send_email(
        inquiry.email,
        "We received your inquiry — Rexx",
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


# ==================== STRIPE PAYMENTS (Flow B) ====================
@api_router.post("/payments/checkout")
async def create_checkout(req: CheckoutRequest, request: Request):
    host_url = str(request.base_url)
    webhook_url = f"{host_url}api/webhook/stripe"
    stripe_checkout = StripeCheckout(api_key=STRIPE_API_KEY, webhook_url=webhook_url)

    success_url = f"{req.origin_url}/payment/success?session_id={{CHECKOUT_SESSION_ID}}"
    cancel_url = f"{req.origin_url}/payment/cancel"

    checkout_req = CheckoutSessionRequest(
        amount=BOOKING_FEE_USD,
        currency="usd",
        success_url=success_url,
        cancel_url=cancel_url,
        metadata={
            "service": req.service,
            "name": req.name,
            "email": req.email,
            "type": "call_booking",
        },
    )
    session: CheckoutSessionResponse = await stripe_checkout.create_checkout_session(checkout_req)

    await db.payment_transactions.insert_one({
        "session_id": session.session_id,
        "service": req.service,
        "name": req.name,
        "email": req.email,
        "message": req.message,
        "amount": BOOKING_FEE_USD,
        "currency": "usd",
        "status": "initiated",
        "payment_status": "pending",
        "created_at": datetime.now(timezone.utc).isoformat(),
        "updated_at": datetime.now(timezone.utc).isoformat(),
    })
    return {"checkout_url": session.url, "session_id": session.session_id}


@api_router.get("/payments/status/{session_id}")
async def get_payment_status(session_id: str):
    record = await db.payment_transactions.find_one({"session_id": session_id}, {"_id": 0})
    if not record:
        raise HTTPException(404, "Transaction not found")

    if record.get("payment_status") != "paid":
        try:
            stripe_checkout = StripeCheckout(api_key=STRIPE_API_KEY, webhook_url="")
            status: CheckoutStatusResponse = await stripe_checkout.get_checkout_status(session_id)
            if status.payment_status == "paid" or status.status == "complete":
                updated = await db.payment_transactions.find_one_and_update(
                    {"session_id": session_id, "payment_status": {"$ne": "paid"}},
                    {"$set": {"status": "completed", "payment_status": "paid",
                              "updated_at": datetime.now(timezone.utc).isoformat()}},
                )
                if updated:
                    # Send booking notification emails once (guarded by status flip)
                    await send_email(
                        INQUIRY_NOTIFICATION_EMAIL,
                        f"PAID Booking: {record['service']} — {record['name']}",
                        owner_inquiry_html(record['name'], record['email'], record['service'],
                                           record.get('message', ''), '', 'Paid $5 call booking'),
                        reply_to=record['email'],
                    )
                    await send_email(
                        record['email'],
                        "Your call is booked — Rexx",
                        visitor_confirmation_html(record['name'], record['service']),
                    )
                record = await db.payment_transactions.find_one({"session_id": session_id}, {"_id": 0})
        except Exception as e:
            logger.error(f"Stripe status check error: {str(e)}")

    return {
        "session_id": record["session_id"],
        "status": record["status"],
        "payment_status": record["payment_status"],
        "service": record.get("service"),
    }


@api_router.post("/webhook/stripe")
async def stripe_webhook(request: Request):
    body = await request.body()
    sig = request.headers.get("Stripe-Signature", "")
    try:
        stripe_checkout = StripeCheckout(api_key=STRIPE_API_KEY, webhook_url="")
        webhook_response = await stripe_checkout.handle_webhook(body, sig)
    except Exception as e:
        logger.error(f"Webhook error: {str(e)}")
        raise HTTPException(400, "Webhook processing failed")

    if webhook_response.session_id and webhook_response.payment_status == "paid":
        await db.payment_transactions.update_one(
            {"session_id": webhook_response.session_id, "payment_status": {"$ne": "paid"}},
            {"$set": {"status": "completed", "payment_status": "paid",
                      "updated_at": datetime.now(timezone.utc).isoformat()}},
        )
    return {"status": "ok"}


# Include the router in the main app
app.include_router(api_router)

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
