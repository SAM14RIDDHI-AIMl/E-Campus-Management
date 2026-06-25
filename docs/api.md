# API Guide

Base URL: `http://127.0.0.1:8000/api`

Send authenticated requests with:

```text
Authorization: Bearer <supabase-access-token>
```

## Authentication

- `POST /auth/register/`: create student, faculty, or admin account.
- `POST /auth/login/`: login and receive access token.
- `POST /auth/logout/`: clear client session.
- `GET /auth/me/`: return current app profile.

## Attendance

- `GET /attendance/`: subject-wise attendance.
- `POST /attendance/mark/`: faculty/admin marks attendance.
- `GET /attendance/reports/`: faculty/admin attendance reports.
- `GET /attendance/summary/`: dashboard summary and low-attendance percentage.

## Notifications

- `GET /notifications/`: fetch notifications.
- `POST /notifications/`: faculty/admin creates notification.
- `POST /notifications/device-token/`: save Expo/FCM token.

## Calendar

- `GET /calendar/`: list events.
- `POST /calendar/`: admin creates event.
- `PUT /calendar/`: admin updates event.
- `DELETE /calendar/`: admin deletes event.

## Placement & Internship

- `GET /internships/`
- `POST /internships/`
- `GET /placements/`
- `POST /placements/`

## Admin

- `GET /students/`
- `GET /faculty/`
- `GET /analytics/dashboard/`
