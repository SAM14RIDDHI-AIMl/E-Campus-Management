alter table public.users enable row level security;
alter table public.students enable row level security;
alter table public.faculty enable row level security;
alter table public.subjects enable row level security;
alter table public.attendance enable row level security;
alter table public.notifications enable row level security;
alter table public.academic_calendar enable row level security;
alter table public.internships enable row level security;
alter table public.placements enable row level security;
alter table public.device_tokens enable row level security;

create or replace function public.current_role()
returns text
language sql
security definer
set search_path = public
as $$
  select role::text from public.users where id = auth.uid()
$$;

create policy "Users can read own profile"
on public.users for select
using (id = auth.uid() or public.current_role() = 'admin');

create policy "Users can update own profile"
on public.users for update
using (id = auth.uid())
with check (id = auth.uid());

create policy "Students can read own student record"
on public.students for select
using (user_id = auth.uid() or public.current_role() in ('faculty', 'admin'));

create policy "Admins manage students"
on public.students for all
using (public.current_role() = 'admin')
with check (public.current_role() = 'admin');

create policy "Faculty visible to staff"
on public.faculty for select
using (user_id = auth.uid() or public.current_role() in ('faculty', 'admin'));

create policy "Admins manage faculty"
on public.faculty for all
using (public.current_role() = 'admin')
with check (public.current_role() = 'admin');

create policy "Subjects visible to authenticated users"
on public.subjects for select
using (auth.uid() is not null);

create policy "Admins manage subjects"
on public.subjects for all
using (public.current_role() = 'admin')
with check (public.current_role() = 'admin');

create policy "Students read own attendance"
on public.attendance for select
using (
  public.current_role() in ('faculty', 'admin')
  or student_id in (select student_id from public.students where user_id = auth.uid())
);

create policy "Faculty and admins manage attendance"
on public.attendance for all
using (public.current_role() in ('faculty', 'admin'))
with check (public.current_role() in ('faculty', 'admin'));

create policy "Authenticated users read notifications"
on public.notifications for select
using (auth.uid() is not null);

create policy "Faculty and admins create notifications"
on public.notifications for insert
with check (public.current_role() in ('faculty', 'admin'));

create policy "Authenticated users read calendar"
on public.academic_calendar for select
using (auth.uid() is not null);

create policy "Admins manage calendar"
on public.academic_calendar for all
using (public.current_role() = 'admin')
with check (public.current_role() = 'admin');

create policy "Authenticated users read internships"
on public.internships for select
using (auth.uid() is not null);

create policy "Admins manage internships"
on public.internships for all
using (public.current_role() = 'admin')
with check (public.current_role() = 'admin');

create policy "Authenticated users read placements"
on public.placements for select
using (auth.uid() is not null);

create policy "Admins manage placements"
on public.placements for all
using (public.current_role() = 'admin')
with check (public.current_role() = 'admin');

create policy "Users manage own device tokens"
on public.device_tokens for all
using (user_id = auth.uid())
with check (user_id = auth.uid());
