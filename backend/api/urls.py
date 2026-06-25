from django.urls import path

from .views import (
    AnalyticsDashboardView,
    AttendanceListView,
    AttendanceMarkView,
    AttendanceReportsView,
    AttendanceSummaryView,
    CalendarView,
    FacultyView,
    InternshipsView,
    NotificationsView,
    PlacementsView,
    StudentsView,
    SubjectsView,
)

urlpatterns = [
    path("students/", StudentsView.as_view()),
    path("faculty/", FacultyView.as_view()),
    path("subjects/", SubjectsView.as_view()),
    path("attendance/", AttendanceListView.as_view()),
    path("attendance/mark/", AttendanceMarkView.as_view()),
    path("attendance/reports/", AttendanceReportsView.as_view()),
    path("attendance/summary/", AttendanceSummaryView.as_view()),
    path("notifications/", NotificationsView.as_view()),
    path("notifications/device-token/", NotificationsView.as_view()),
    path("calendar/", CalendarView.as_view()),
    path("internships/", InternshipsView.as_view()),
    path("placements/", PlacementsView.as_view()),
    path("analytics/dashboard/", AnalyticsDashboardView.as_view()),
]
