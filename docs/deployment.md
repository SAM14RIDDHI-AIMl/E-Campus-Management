# Deployment Guide

## Backend

Deploy Django to Render, Railway, Fly.io, or a VPS.

Required environment variables:

- `DJANGO_SECRET_KEY`
- `DJANGO_DEBUG=False`
- `DJANGO_ALLOWED_HOSTS`
- `CORS_ALLOWED_ORIGINS`
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `FIREBASE_SERVER_KEY`

Run command:

```bash
gunicorn ecampus.wsgi:application
```

## Frontend

Build Expo app:

```bash
cd E-Campus-Management/frontend
npx eas build --platform android
npx eas build --platform ios
```

Set:

- `EXPO_PUBLIC_API_URL`
- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`

## Supabase

Enable email authentication, run schema and policies, and keep the service role key only on the Django backend.
