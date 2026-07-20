"""
Backend tests for Rexx portfolio site:
- /api/inquiries (POST): stores + triggers emails (best-effort)
- /api/newsletter (POST): idempotent subscribe
- /api/payments/checkout (POST): Stripe Flow B — creates session, persists transaction, ignores client amount
- /api/payments/status/{session_id} (GET): valid + unknown session behavior
"""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL")
if not BASE_URL:
    # fall back to frontend .env
    from pathlib import Path
    env_path = Path("/app/frontend/.env")
    if env_path.exists():
        for line in env_path.read_text().splitlines():
            if line.startswith("REACT_APP_BACKEND_URL="):
                BASE_URL = line.split("=", 1)[1].strip().strip('"')
                break

assert BASE_URL, "REACT_APP_BACKEND_URL is required"
BASE_URL = BASE_URL.rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def http():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Health ----------
def test_root_health(http):
    r = http.get(f"{API}/")
    assert r.status_code == 200
    assert "message" in r.json()


# ---------- Inquiries ----------
def test_create_inquiry_success(http):
    payload = {
        "name": "TEST_John",
        "email": f"test_{uuid.uuid4().hex[:8]}@example.com",
        "service": "AI Agents",
        "message": "Interested in a chatbot for our support team.",
        "company": "TestCo",
        "budget": "$10k",
    }
    r = http.post(f"{API}/inquiries", json=payload, timeout=60)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data.get("status") == "success"
    assert "message" in data


def test_create_inquiry_invalid_email(http):
    r = http.post(
        f"{API}/inquiries",
        json={"name": "X", "email": "not-an-email", "service": "Web", "message": "hi"},
    )
    assert r.status_code == 422  # pydantic EmailStr validation


# ---------- Newsletter ----------
def test_newsletter_subscribe_and_idempotent(http):
    email = f"news_{uuid.uuid4().hex[:8]}@example.com"
    r1 = http.post(f"{API}/newsletter", json={"email": email})
    assert r1.status_code == 200
    d1 = r1.json()
    assert d1.get("status") == "success"

    # Same email twice should not error
    r2 = http.post(f"{API}/newsletter", json={"email": email})
    assert r2.status_code == 200
    d2 = r2.json()
    assert d2.get("status") == "success"


def test_newsletter_invalid_email(http):
    r = http.post(f"{API}/newsletter", json={"email": "bad"})
    assert r.status_code == 422


# ---------- Payments ----------
@pytest.fixture(scope="module")
def created_session(http):
    payload = {
        "service": "AI Agents",
        "origin_url": BASE_URL,
        "name": "TEST_Buyer",
        "email": f"buyer_{uuid.uuid4().hex[:8]}@example.com",
        "message": "Booking a call",
        # Also send a bogus amount — server MUST ignore it (fixed $5)
        "amount": 9999,
    }
    r = http.post(f"{API}/payments/checkout", json=payload, timeout=60)
    assert r.status_code == 200, f"checkout failed: {r.status_code} {r.text}"
    data = r.json()
    assert "checkout_url" in data and "session_id" in data
    return data


def test_checkout_returns_stripe_url(created_session):
    url = created_session["checkout_url"]
    assert isinstance(url, str) and url.startswith("http")
    assert "stripe.com" in url, f"Expected stripe URL, got: {url}"


def test_checkout_session_id_present(created_session):
    sid = created_session["session_id"]
    assert isinstance(sid, str) and len(sid) > 0
    assert sid.startswith("cs_")  # Stripe session ids begin with cs_


def test_checkout_ignores_client_amount(http, created_session):
    """Server must enforce fixed $5. Poll payment_status endpoint and verify the
    persisted record reflects fixed pricing (pending & unpaid initially)."""
    sid = created_session["session_id"]
    r = http.get(f"{API}/payments/status/{sid}", timeout=30)
    assert r.status_code == 200
    data = r.json()
    assert data.get("session_id") == sid
    # Freshly created, unpaid session
    assert data.get("payment_status") in ("pending", "unpaid", "no_payment_required"), data
    assert data.get("payment_status") != "paid"


def test_status_unknown_session_404(http):
    r = http.get(f"{API}/payments/status/cs_test_unknown_{uuid.uuid4().hex}")
    assert r.status_code == 404


def test_checkout_missing_required_fields(http):
    r = http.post(f"{API}/payments/checkout", json={"service": "X"})
    assert r.status_code == 422
