create extension if not exists "uuid-ossp";

create type user_role as enum ('student', 'faculty', 'admin');
create type attendance_status as enum ('present', 'absent');
create type notification_type as enum ('attendance', 'exam', 'holiday', 'internship', 'placement', 'general');
create type calendar_category as enum ('academic', 'exam', 'holiday', 'event');

create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  email text unique not null,
  role user_role not null default 'student',
  created_at timestamptz not null default now()
);

create table public.students (
  student_id bigserial primary key,
  user_id uuid not null unique references public.users(id) on delete cascade,
  department text not null,
  semester int not null check (semester between 1 and 12),
  enrollment_number text unique not null
);

create table public.faculty (
  faculty_id bigserial primary key,
  user_id uuid not null unique references public.users(id) on delete cascade,
  department text not null,
  designation text not null
);

create table public.subjects (
  subject_id bigserial primary key,
  subject_name text not null,
  semester int not null check (semester between 1 and 12),
  department text not null
);

create table public.attendance (
  attendance_id bigserial primary key,
  student_id bigint not null references public.students(student_id) on delete cascade,
  subject_id bigint not null references public.subjects(subject_id) on delete cascade,
  date date not null,
  status attendance_status not null,
  marked_by bigint references public.faculty(faculty_id) on delete set null,
  created_at timestamptz not null default now(),
  unique (student_id, subject_id, date)
);

create table public.notifications (
  notification_id bigserial primary key,
  title text not null,
  description text not null,
  type notification_type not null default 'general',
  created_at timestamptz not null default now()
);

create table public.academic_calendar (
  event_id bigserial primary key,
  title text not null,
  description text,
  event_date date not null,
  category calendar_category not null default 'academic'
);

create table public.internships (
  internship_id bigserial primary key,
  company_name text not null,
  role text not null,
  eligibility text not null,
  deadline date not null,
  created_at timestamptz not null default now()
);

create table public.placements (
  placement_id bigserial primary key,
  company_name text not null,
  package text not null,
  eligibility text not null,
  deadline date not null,
  created_at timestamptz not null default now()
);

create table public.device_tokens (
  device_token_id bigserial primary key,
  user_id uuid not null references public.users(id) on delete cascade,
  token text not null unique,
  created_at timestamptz not null default now()
);

create index idx_attendance_student on public.attendance(student_id);
create index idx_attendance_subject on public.attendance(subject_id);
create index idx_calendar_date on public.academic_calendar(event_date);
create index idx_internship_deadline on public.internships(deadline);
create index idx_placement_deadline on public.placements(deadline);
