# Copilot instructions for FernaceLabs

## Project shape

This repository contains the Fernace Labs Private Ltd portfolio/booking application:

- `frontend/` is a Create React App application built with CRACO, React Router, Tailwind CSS, Radix-based UI primitives, and custom CSS. `src/App.js` owns the route table and the global loading screen, header/footer, scroll reset, and toast provider. Public pages live in `src/pages/`; reusable marketing sections live in `src/components/`; API calls are centralized in `src/utils/api.js`.
- `backend/` is a FastAPI application in `server.py`. It loads configuration from `backend/.env`, exposes all application routes under the `/api` router, and uses Motor to access MongoDB. The backend owns inquiry/newsletter persistence, Razorpay order creation and signature verification, email notifications, and JWT-protected admin endpoints.
- The frontend and backend are separate processes. The frontend reads `REACT_APP_BACKEND_URL` and appends `/api`; do not hard-code a backend URL in components. Backend tests also use that variable to call a running backend.

The admin area is part of the same React app but is intentionally a separate visual surface: paths beginning with `/admin` omit the marketing `Header` and `Footer`. Admin login stores the JWT in `localStorage` under `rexx_admin_token`; `src/utils/adminApi.js` attaches it as a Bearer token for `/auth/me` and `/admin/*` calls.

## Build, test, and lint commands

Run frontend commands from `frontend/` and use the repository's Yarn lockfile:

```bash
yarn install
yarn start
yarn build
yarn test
```

For a non-interactive frontend test run or one test file, use Create React App's Jest arguments, for example:

```bash
yarn test --watchAll=false
yarn test --watchAll=false --runTestsByPath src/path/to/example.test.js
```

There are currently no frontend test files in the repository. `yarn build` is the available production validation command. There is no standalone frontend `lint` script or checked-in ESLint configuration; CRACO applies the React Hooks lint rules during the build/dev workflow.

Install backend dependencies in the active Python environment, then run the API from `backend/`:

```bash
python -m pip install -r requirements.txt
uvicorn server:app --reload --host 0.0.0.0 --port 8001
```

Backend tests are integration tests against a running backend and MongoDB, not isolated FastAPI unit tests. Set `REACT_APP_BACKEND_URL` to the backend base URL (or provide the expected environment files) before running:

```bash
python -m pytest backend/tests/ -v
python -m pytest backend/tests/test_rexx_backend.py -v
python -m pytest backend/tests/test_admin_auth.py::TestLogin::test_login_success_returns_token -v
```

`backend/pytest.ini` deliberately enables two xdist workers with `--dist loadscope`; do not change those `addopts`. The tests cover the Razorpay-era API contract, so payment tests require usable Razorpay configuration and the test database. Backend dependencies include Black, isort, Flake8, and mypy, but no repository lint/type-check command or configuration is defined; do not assume an unconfigured invocation is a project check.

## Backend/API conventions

- Add API endpoints to `api_router` in `backend/server.py`; the router is included once with the `/api` prefix. Keep request/response schemas as Pydantic models near the existing models.
- Keep handlers async and use the existing Motor `db` client. Mongo responses intended for clients must project out `_id`, as the admin list endpoints do.
- Environment configuration is loaded at import time from `backend/.env`. Important values include `MONGO_URL`, `DB_NAME`, `REACT_APP_BACKEND_URL`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `JWT_SECRET`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `CORS_ORIGINS`, and email settings. Never put credentials in source or tests.
- Validate user input through Pydantic (`EmailStr` is used for email fields). Persist ISO-8601 UTC timestamps and generated UUIDs for application records.
- Booking price is a server-side invariant: `BOOKING_FEE_INR` (default `299`) is converted to paise and returned by `/payments/create-order`; ignore any client-provided amount. Payment verification must validate Razorpay signatures before changing a transaction to `paid`, and the update is idempotent.
- Admin authentication uses bcrypt password hashes and HS256 JWTs. Protected routes depend on `get_current_admin`; preserve 401 behavior for missing, malformed, expired, non-admin, or unknown-user tokens. Startup seeds or repairs the configured admin user only when `JWT_SECRET` is set.
- Email delivery is best-effort through the Emergent email integration. Preserve logging and response behavior when the email key is absent or delivery fails; persistence and payment state are not dependent on successful notification delivery.

## Frontend conventions

- Use the `@/` alias for imports from `frontend/src` (configured in `jsconfig.json` and `craco.config.js`). Keep network behavior in `src/utils/api.js` or `src/utils/adminApi.js`, rather than issuing ad hoc Axios calls throughout pages.
- Public route changes belong in `AppContent` in `src/App.js`. Preserve the initial `LoadingScreen` gate and the `/admin` chrome split when adding routes.
- The payment flow is `BookingModal` -> `createOrder` -> dynamically loaded Razorpay checkout -> `verifyPayment`; success/cancel pages handle the resulting redirect. Keep the fixed server amount authoritative and do not trust browser pricing.
- Reuse the existing shared UI primitives under `src/components/ui/` and the existing CSS variables/custom styles. Tailwind scans `src/**/*.{js,jsx,ts,tsx}` and `public/index.html`.
- Preserve `data-testid` values in `src/constants/testIds/` and admin components when changing user-facing flows; the backend/e2e-style checks and future browser tests use stable test IDs.
