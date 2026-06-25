# Testing Guide

## Backend

Run Django checks:

```bash
cd E-Campus-Management/backend
python manage.py check
```

Run tests:

```bash
python manage.py test
```

## Frontend

Run Expo:

```bash
cd E-Campus-Management/frontend
npm start
```

Verify:

- Student signup creates a Supabase Auth user and student row.
- Login returns the correct role.
- Student sees attendance, calendar, notifications, internships, and placements.
- Faculty can fetch students and submit attendance.
- Admin can view analytics, students, and teachers.

## Postman

1. Login with `POST /api/auth/login/`.
2. Copy `access_token`.
3. Use `Authorization: Bearer <token>` on protected requests.
