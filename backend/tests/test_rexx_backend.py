"""
Backend tests for Rexx portfolio site (Razorpay era):
- /api/inquiries (POST): stores + triggers emails (best-effort)
- /api/newsletter (POST): idempotent subscribe
- /api/payments/create-order (POST): Razorpay order creation — fixed 29900 paise
- /api/payments/verify (POST): rejects bad signatures with 400, no 'paid' flip
- /api/payments/status/{order_id} (GET): valid pending + 404 for unknown
- Stripe endpoints must be gone
"""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL")
if not BASE_URL:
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
    assert r.status_code == 422


# ---------- Newsletter ----------
def test_newsletter_subscribe_and_idempotent(http):
    email = f"news_{uuid.uuid4().hex[:8]}@example.com"
    r1 = http.post(f"{API}/newsletter", json={"email": email})
    assert r1.status_code == 200
    assert r1.json().get("status") == "success"

    r2 = http.post(f"{API}/newsletter", json={"email": email})
    assert r2.status_code == 200
    assert r2.json().get("status") == "success"


def test_newsletter_invalid_email(http):
    r = http.post(f"{API}/newsletter", json={"email": "bad"})
    assert r.status_code == 422


# ---------- Razorpay Payments ----------
@pytest.fixture(scope="module")
def created_order(http):
    payload = {
        "service": "AI Agents",
        "name": "TEST_Buyer",
        "email": f"buyer_{uuid.uuid4().hex[:8]}@example.com",
        "message": "Booking a call",
        # Server MUST ignore any client-supplied amount
        "amount": 9999,
    }
    r = http.post(f"{API}/payments/create-order", json=payload, timeout=60)
    assert r.status_code == 200, f"create-order failed: {r.status_code} {r.text}"
    return r.json()


def test_create_order_returns_expected_shape(created_order):
    data = created_order
    assert "order_id" in data and data["order_id"].startswith("order_"), data
    assert data["amount"] == 29900, f"Expected 29900 paise, got {data.get('amount')}"
    assert data["currency"] == "INR"
    assert "key_id" in data and data["key_id"].startswith("rzp_test_"), data
    assert data.get("booking_fee_inr") == 299


def test_create_order_ignores_client_amount(http):
    # Fresh call with an inflated bogus amount — must still return 29900
    r = http.post(f"{API}/payments/create-order", json={
        "service": "Web",
        "name": "TEST_Cheat",
        "email": f"cheat_{uuid.uuid4().hex[:8]}@example.com",
        "message": "",
        "amount": 100000000,
    }, timeout=60)
    assert r.status_code == 200
    data = r.json()
    assert data["amount"] == 29900
    assert data["booking_fee_inr"] == 299


def test_payment_status_pending_for_new_order(http, created_order):
    order_id = created_order["order_id"]
    r = http.get(f"{API}/payments/status/{order_id}", timeout=30)
    assert r.status_code == 200
    data = r.json()
    assert data["order_id"] == order_id
    assert data["payment_status"] == "pending"
    assert data["status"] == "created"
    assert data["service"] == "AI Agents"


def test_payment_status_unknown_order_404(http):
    r = http.get(f"{API}/payments/status/order_unknown_{uuid.uuid4().hex}")
    assert r.status_code == 404


def test_verify_rejects_bad_signature_and_does_not_mark_paid(http, created_order):
    """Use a real order_id but a fake payment_id + signature. Must return 400
    (bad signature) AND the transaction must NOT be flipped to paid."""
    order_id = created_order["order_id"]
    r = http.post(f"{API}/payments/verify", json={
        "razorpay_order_id": order_id,
        "razorpay_payment_id": "pay_FAKE_fakefake123",
        "razorpay_signature": "deadbeef" * 8,
    }, timeout=30)
    assert r.status_code == 400, f"Expected 400 bad signature, got {r.status_code}: {r.text}"

    # Verify the transaction is NOT marked paid
    s = http.get(f"{API}/payments/status/{order_id}", timeout=30)
    assert s.status_code == 200
    data = s.json()
    assert data["payment_status"] != "paid", data
    # After a failed signature, backend sets it to 'failed'
    assert data["payment_status"] in ("failed", "pending"), data


def test_verify_unknown_order_returns_404(http):
    r = http.post(f"{API}/payments/verify", json={
        "razorpay_order_id": f"order_unknown_{uuid.uuid4().hex}",
        "razorpay_payment_id": "pay_fake",
        "razorpay_signature": "sig_fake",
    })
    assert r.status_code == 404


def test_create_order_missing_required_fields(http):
    r = http.post(f"{API}/payments/create-order", json={"service": "X"})
    assert r.status_code == 422


# ---------- Stripe endpoints must be gone ----------
def test_stripe_checkout_endpoint_removed(http):
    r = http.post(f"{API}/payments/checkout", json={"service": "X"})
    # Either 404 (route absent) or 405 (method not allowed) is acceptable
    assert r.status_code in (404, 405), f"Expected 404/405, got {r.status_code}: {r.text[:200]}"


def test_stripe_checkout_get_removed(http):
    r = http.get(f"{API}/payments/checkout")
    assert r.status_code in (404, 405)
