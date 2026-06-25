from datetime import date

from rest_framework.exceptions import ValidationError
from rest_framework.views import APIView

from services.supabase_client import supabase_admin
from services.fcm import send_push_notification
from utils.permissions import require_role, require_user
from utils.responses import created, ok


def table(name):
    return supabase_admin().table(name)


def current_student_id(user_id):
    row = table("students").select("student_id").eq("user_id", user_id).single().execute().data
    return row["student_id"]


def attendance_percentage(records):
    total = len(records)
    if total == 0:
        return 0
    present = len([record for record in records if record["status"] == "present"])
    return round((present / total) * 100)


class StudentsView(APIView):
    def get(self, request):
        require_role(request, "faculty", "admin")
        data = table("students").select("*, users(name,email)").execute().data
        normalized = [{**item, "name": item["users"]["name"], "email": item["users"]["email"]} for item in data]
        return ok(normalized)


class FacultyView(APIView):
    def get(self, request):
        require_role(request, "admin")
        data = table("faculty").select("*, users(name,email)").execute().data
        normalized = [{**item, "name": item["users"]["name"], "email": item["users"]["email"]} for item in data]
        return ok(normalized)


class SubjectsView(APIView):
    def get(self, request):
        require_role(request, "faculty", "admin")
        return ok(table("subjects").select("*").order("semester").execute().data)


class AttendanceListView(APIView):
    def get(self, request):
        user = require_role(request, "student", "faculty", "admin")
        if user["role"] == "student":
            student_id = current_student_id(user["id"])
            records = table("attendance").select("*, subjects(subject_name)").eq("student_id", student_id).execute().data
        else:
            records = table("attendance").select("*, subjects(subject_name)").execute().data

        grouped = {}
        for record in records:
            subject_id = record["subject_id"]
            grouped.setdefault(subject_id, {"subject_id": subject_id, "subject_name": record["subjects"]["subject_name"], "records": []})
            grouped[subject_id]["records"].append(record)

        result = []
        for group in grouped.values():
            records_for_subject = group.pop("records")
            group["total_count"] = len(records_for_subject)
            group["present_count"] = len([item for item in records_for_subject if item["status"] == "present"])
            group["percentage"] = attendance_percentage(records_for_subject)
            result.append(group)
        return ok(result)


class AttendanceMarkView(APIView):
    def post(self, request):
        user = require_role(request, "faculty", "admin")
        subject_id = request.data.get("subject_id")
        records = request.data.get("records", {})
        if not subject_id or not records:
            raise ValidationError("subject_id and records are required.")
        marked_by = table("faculty").select("faculty_id").eq("user_id", user["id"]).execute().data
        faculty_id = marked_by[0]["faculty_id"] if marked_by else None
        rows = [
            {
                "student_id": int(student_id),
                "subject_id": int(subject_id),
                "date": str(date.today()),
                "status": status,
                "marked_by": faculty_id,
            }
            for student_id, status in records.items()
        ]
        return created(table("attendance").upsert(rows, on_conflict="student_id,subject_id,date").execute().data)


class AttendanceReportsView(APIView):
    def get(self, request):
        require_role(request, "faculty", "admin")
        records = table("attendance").select("*, students(student_id, users(name)), subjects(subject_name)").execute().data
        grouped = {}
        for record in records:
            key = (record["student_id"], record["subject_id"])
            grouped.setdefault(
                key,
                {
                    "student_id": record["student_id"],
                    "subject_id": record["subject_id"],
                    "student_name": record["students"]["users"]["name"],
                    "subject_name": record["subjects"]["subject_name"],
                    "records": [],
                },
            )
            grouped[key]["records"].append(record)
        reports = []
        for report in grouped.values():
            report["percentage"] = attendance_percentage(report.pop("records"))
            reports.append(report)
        return ok(reports)


class AttendanceSummaryView(APIView):
    def get(self, request):
        user = require_user(request)
        student_id = current_student_id(user["id"]) if user["role"] == "student" else None
        query = table("attendance").select("*")
        records = query.eq("student_id", student_id).execute().data if student_id else query.execute().data
        internships = table("internships").select("internship_id").execute().data
        placements = table("placements").select("placement_id").execute().data
        notifications = table("notifications").select("notification_id").execute().data
        return ok(
            {
                "percentage": attendance_percentage(records),
                "internships": len(internships),
                "placements": len(placements),
                "notifications": len(notifications),
            }
        )


class NotificationsView(APIView):
    def get(self, request):
        require_user(request)
        return ok(table("notifications").select("*").order("created_at", desc=True).execute().data)

    def post(self, request):
        user = require_user(request)
        if request.path.endswith("device-token/"):
            return created(table("device_tokens").upsert({"user_id": user["id"], "token": request.data.get("token")}).execute().data)
        require_role(request, "faculty", "admin")
        inserted = table("notifications").insert(request.data).execute().data
        tokens = [row["token"] for row in table("device_tokens").select("token").execute().data]
        send_push_notification(tokens, request.data.get("title", "E-Campus"), request.data.get("description", ""), {"type": request.data.get("type", "general")})
        return created(inserted)

    def delete(self, request):
        require_role(request, "admin")
        return ok(table("notifications").delete().eq("notification_id", request.data.get("notification_id")).execute().data)


class CalendarView(APIView):
    def get(self, request):
        require_user(request)
        return ok(table("academic_calendar").select("*").order("event_date").execute().data)

    def post(self, request):
        require_role(request, "admin")
        return created(table("academic_calendar").insert(request.data).execute().data)

    def put(self, request):
        require_role(request, "admin")
        event_id = request.data.get("event_id")
        return ok(table("academic_calendar").update(request.data).eq("event_id", event_id).execute().data)

    def delete(self, request):
        require_role(request, "admin")
        return ok(table("academic_calendar").delete().eq("event_id", request.data.get("event_id")).execute().data)


class InternshipsView(APIView):
    def get(self, request):
        require_user(request)
        return ok(table("internships").select("*").order("deadline").execute().data)

    def post(self, request):
        require_role(request, "admin")
        return created(table("internships").insert(request.data).execute().data)

    def put(self, request):
        require_role(request, "admin")
        internship_id = request.data.get("internship_id")
        return ok(table("internships").update(request.data).eq("internship_id", internship_id).execute().data)

    def delete(self, request):
        require_role(request, "admin")
        return ok(table("internships").delete().eq("internship_id", request.data.get("internship_id")).execute().data)


class PlacementsView(APIView):
    def get(self, request):
        require_user(request)
        return ok(table("placements").select("*").order("deadline").execute().data)

    def post(self, request):
        require_role(request, "admin")
        return created(table("placements").insert(request.data).execute().data)

    def put(self, request):
        require_role(request, "admin")
        placement_id = request.data.get("placement_id")
        return ok(table("placements").update(request.data).eq("placement_id", placement_id).execute().data)

    def delete(self, request):
        require_role(request, "admin")
        return ok(table("placements").delete().eq("placement_id", request.data.get("placement_id")).execute().data)


class AnalyticsDashboardView(APIView):
    def get(self, request):
        require_role(request, "admin")
        students = table("students").select("student_id").execute().data
        faculty = table("faculty").select("faculty_id").execute().data
        records = table("attendance").select("*").execute().data
        average = attendance_percentage(records)
        return ok({"students": len(students), "faculty": len(faculty), "attendance_average": average, "low_attendance": int(average < 75)})
