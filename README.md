# E-Campus Management System

Production-ready starter for a web E-Campus Management System built with React, Vite, Django REST Framework, Supabase PostgreSQL/Auth/Realtime/RLS, and browser notifications.

## STEP 1: Project Architecture

```text
E-Campus-Management/
├── frontend/        React web app, screens, navigation, services, Redux state
├── backend/         Django REST API, Supabase service layer, auth middleware
├── supabase/        PostgreSQL schema, RLS policies, seed data
├── docs/            Setup, API, deployment, and testing guides
└── .env.example     Required environment variables
```

## Dependencies

Frontend:

```bash
cd E-Campus-Management/frontend
npm install
npm start
```

Backend:

```bash
cd E-Campus-Management/backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py runserver
```

Supabase:

1. Create a Supabase project.
2. Run `supabase/schema.sql`, then `supabase/policies.sql`, then `supabase/seed.sql` in the SQL editor.
3. Copy Supabase URL, anon key, and service-role key into `.env` files.

## Generated Files

- `frontend/App.js`: React app entry point.
- `frontend/navigation/AppNavigator.js`: Role-aware navigation.
- `frontend/screens/*`: Authentication, student, faculty, and admin UI screens.
- `frontend/services/*`: Axios API client, Supabase client, notifications helper.
- `frontend/redux/*`: Redux Toolkit store and auth slice.
- `backend/ecampus/*`: Django settings and URL configuration.
- `backend/api/*`: REST endpoints for attendance, notifications, calendar, placements, internships, users, and analytics.
- `backend/auth/*`: Supabase-backed register/login/logout/me APIs.
- `backend/services/supabase_client.py`: Central Supabase client factory.
- `supabase/*.sql`: Database schema, RLS policies, and sample data.
- `docs/*.md`: Setup, API, testing, and deployment instructions.

## Run Order

1. Create Supabase project and run SQL files.
2. Copy `.env.example` to `.env` in the project root.
3. Copy frontend variables to `frontend/.env` if you want to keep web-specific values separate.
4. Install backend dependencies and start Django.
5. Install frontend dependencies and start the Vite web app.
