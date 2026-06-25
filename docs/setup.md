# Setup Guide

## STEP 1: Generate Project Architecture

The app is split into:

- `frontend`: Expo React Native mobile app.
- `backend`: Django REST Framework API.
- `supabase`: PostgreSQL schema, RLS policies, and seed data.
- `docs`: setup, API, testing, and deployment notes.

## STEP 2: Folder Structure

Run this from the workspace root if you need to recreate folders:

```bash
chmod +x create_structure.sh
./create_structure.sh
```

## STEP 3: Install Dependencies

Frontend:

```bash
cd E-Campus-Management/frontend
npm install
```

Backend:

```bash
cd E-Campus-Management/backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

## STEP 4: Setup Supabase Project

Create a Supabase project, then copy:

- Project URL
- Anon key
- Service role key

Paste them into `E-Campus-Management/.env`.

## STEP 5: Create Supabase Database Schema

Run these files in order in Supabase SQL Editor:

1. `supabase/schema.sql`
2. `supabase/policies.sql`
3. `supabase/seed.sql`

## STEP 6: Setup Authentication

Supabase Auth stores login credentials. The public `users` table stores app roles and profile metadata. Django registers users through Supabase Admin APIs and returns the Supabase access token to the mobile app.

## STEP 7: Setup React Native App

Copy these frontend variables into your Expo environment:

```bash
EXPO_PUBLIC_API_URL=http://127.0.0.1:8000/api
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Start Expo:

```bash
npm start
```
