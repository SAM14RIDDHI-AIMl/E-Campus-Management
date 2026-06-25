insert into public.subjects (subject_name, semester, department) values
('Data Structures', 3, 'Computer Science'),
('Database Management Systems', 3, 'Computer Science'),
('Operating Systems', 4, 'Computer Science')
on conflict do nothing;

insert into public.notifications (title, description, type) values
('Midterm Exam Schedule', 'Midterm exams begin next Monday. Check the academic calendar for dates.', 'exam'),
('Holiday Notice', 'Campus will remain closed for the public holiday.', 'holiday'),
('Attendance Reminder', 'Students below 75 percent attendance should attend upcoming classes.', 'attendance');

insert into public.academic_calendar (title, description, event_date, category) values
('Semester Orientation', 'Department-wise orientation sessions.', '2026-07-01', 'academic'),
('Midterm Exams', 'Internal assessment week.', '2026-08-17', 'exam'),
('Independence Day', 'Campus holiday.', '2026-08-15', 'holiday');

insert into public.internships (company_name, role, eligibility, deadline) values
('TechNova Labs', 'Frontend Intern', 'CS/IT students, semester 4 and above', '2026-07-20'),
('CloudBridge', 'Backend Intern', 'Python and database fundamentals', '2026-07-25');

insert into public.placements (company_name, package, eligibility, deadline) values
('Infosys', '6 LPA', 'Final year students with CGPA 7+', '2026-08-05'),
('TCS Digital', '8 LPA', 'Final year CS/IT students with CGPA 7.5+', '2026-08-10');
