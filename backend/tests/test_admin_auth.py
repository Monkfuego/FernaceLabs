"""
Admin JWT auth + admin dashboard endpoints tests.
- POST /api/auth/login (success + wrong password + unknown user)
- GET  /api/auth/me (with/without/invalid token)
- GET  /api/admin/stats|inquiries|bookings|newsletter (with/without token)
- Verify bcrypt password hash stored in db.admin_users (via login idempotency
  after a fresh restart) and revenue_inr math = paid_bookings * 299.
"""
import os
import pytest
import requests
from pathlib import Path

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL")
if not BASE_URL:
    env_path = Path("/app/frontend/.env")
    if env_path.exists():
        for line in env_path.read_text().splitlines():
            if line.startswith("REACT_APP_BACKEND_URL="):
                BASE_URL = line.split("=", 1)[1].strip().strip('"')
                break

assert BASE_URL, "REACT_APP_BACKEND_URL is required"
BASE_URL = BASE_URL.rstrip("/")
API = f"{BASE_URL}/api"

ADMIN_USERNAME = "Monkfuego@2004"
ADMIN_PASSWORD = "TaraDumb@2004"
BOOKING_FEE_INR = 299


@pytest.fixture(scope="module")
def http():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="module")
def admin_token(http):
    r = http.post(f"{API}/auth/login", json={
        "username": ADMIN_USERNAME, "password": ADMIN_PASSWORD,
    })
    assert r.status_code == 200, f"Admin login failed: {r.status_code} {r.text}"
    body = r.json()
    assert "token" in body and isinstance(body["token"], str) and len(body["token"]) > 20
    assert body["username"] == ADMIN_USERNAME
    assert body["role"] == "admin"
    return body["token"]


# ---------- POST /api/auth/login ----------
class TestLogin:
    def test_login_success_returns_token(self, http):
        r = http.post(f"{API}/auth/login", json={
            "username": ADMIN_USERNAME, "password": ADMIN_PASSWORD,
        })
        assert r.status_code == 200
        data = r.json()
        assert set(["token", "username", "role"]).issubset(data.keys())
        # JWT sanity: three dot-separated base64 segments
        assert data["token"].count(".") == 2
        assert data["role"] == "admin"

    def test_login_wrong_password_401(self, http):
        r = http.post(f"{API}/auth/login", json={
            "username": ADMIN_USERNAME, "password": "not-the-real-password",
        })
        assert r.status_code == 401

    def test_login_unknown_user_401(self, http):
        r = http.post(f"{API}/auth/login", json={
            "username": "nobody-here@fake", "password": "whatever",
        })
        assert r.status_code == 401

    def test_login_missing_fields_422(self, http):
        r = http.post(f"{API}/auth/login", json={"username": ADMIN_USERNAME})
        assert r.status_code in (400, 422)


# ---------- GET /api/auth/me ----------
class TestMe:
    def test_me_without_token_401(self, http):
        r = http.get(f"{API}/auth/me")
        assert r.status_code == 401

    def test_me_with_garbage_token_401(self, http):
        r = http.get(f"{API}/auth/me", headers={"Authorization": "Bearer not.a.jwt"})
        assert r.status_code == 401

    def test_me_with_valid_token_returns_admin(self, http, admin_token):
        r = http.get(f"{API}/auth/me", headers={"Authorization": f"Bearer {admin_token}"})
        assert r.status_code == 200
        data = r.json()
        assert data["username"] == ADMIN_USERNAME
        assert data["role"] == "admin"


# ---------- Admin endpoints security (no token = 401) ----------
class TestAdminSecurity:
    @pytest.mark.parametrize("path", [
        "/admin/stats", "/admin/inquiries", "/admin/bookings", "/admin/newsletter",
    ])
    def test_admin_endpoint_requires_token(self, http, path):
        r = http.get(f"{API}{path}")
        assert r.status_code == 401, f"{path} did not require auth: {r.status_code}"

    @pytest.mark.parametrize("path", [
        "/admin/stats", "/admin/inquiries", "/admin/bookings", "/admin/newsletter",
    ])
    def test_admin_endpoint_rejects_bad_token(self, http, path):
        r = http.get(f"{API}{path}", headers={"Authorization": "Bearer garbage.token.here"})
        assert r.status_code == 401


# ---------- Admin endpoints with valid token ----------
class TestAdminEndpoints:
    def _auth(self, token):
        return {"Authorization": f"Bearer {token}"}

    def test_stats_shape_and_revenue_math(self, http, admin_token):
        r = http.get(f"{API}/admin/stats", headers=self._auth(admin_token))
        assert r.status_code == 200
        data = r.json()
        for k in ["total_inquiries", "total_bookings", "paid_bookings",
                  "newsletter_subscribers", "revenue_inr"]:
            assert k in data, f"Missing key: {k}"
            assert isinstance(data[k], int), f"{k} not int: {type(data[k])}"
        assert data["revenue_inr"] == data["paid_bookings"] * BOOKING_FEE_INR

    def test_inquiries_list(self, http, admin_token):
        r = http.get(f"{API}/admin/inquiries", headers=self._auth(admin_token))
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        # If any items, none should leak Mongo _id
        for item in data[:5]:
            assert "_id" not in item

    def test_bookings_list(self, http, admin_token):
        r = http.get(f"{API}/admin/bookings", headers=self._auth(admin_token))
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        for item in data[:5]:
            assert "_id" not in item

    def test_newsletter_list(self, http, admin_token):
        r = http.get(f"{API}/admin/newsletter", headers=self._auth(admin_token))
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        for item in data[:5]:
            assert "_id" not in item


# ---------- Bcrypt storage & idempotent seed ----------
class TestBcryptStorage:
    def test_admin_password_is_bcrypt_in_db(self):
        """Directly check MongoDB that password_hash is bcrypt (starts with $2b$)
        and not plaintext."""
        import pymongo
        mongo_url = os.environ.get("MONGO_URL", "mongodb://localhost:27017")
        db_name = os.environ.get("DB_NAME", "test_database")
        # Fallback to reading backend/.env if env not exported to this process
        if not mongo_url or not db_name or db_name == "test_database":
            env_path = Path("/app/backend/.env")
            if env_path.exists():
                for line in env_path.read_text().splitlines():
                    line = line.strip()
                    if line.startswith("MONGO_URL="):
                        mongo_url = line.split("=", 1)[1].strip().strip('"')
                    elif line.startswith("DB_NAME="):
                        db_name = line.split("=", 1)[1].strip().strip('"')
        c = pymongo.MongoClient(mongo_url, serverSelectionTimeoutMS=3000)
        try:
            doc = c[db_name].admin_users.find_one({"username": ADMIN_USERNAME})
        finally:
            c.close()
        assert doc is not None, "Admin user not seeded in db.admin_users"
        assert "password_hash" in doc, "password_hash missing"
        hashed = doc["password_hash"]
        assert hashed.startswith("$2b$") or hashed.startswith("$2a$"), (
            f"Password not bcrypt-hashed: prefix={hashed[:4]}"
        )
        assert ADMIN_PASSWORD not in hashed, "Plaintext password stored!"
