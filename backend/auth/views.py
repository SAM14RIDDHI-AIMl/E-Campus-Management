from rest_framework.exceptions import ValidationError
from rest_framework.views import APIView

from services.supabase_client import supabase_admin, supabase_anon
from utils.permissions import require_user
from utils.responses import created, ok


class RegisterView(APIView):
    def post(self, request):
        payload = request.data
        required = ["name", "email", "password", "role"]
        missing = [field for field in required if not payload.get(field)]
        if missing:
            raise ValidationError({"missing": missing})

        role = payload["role"]
        if role not in {"student", "faculty", "admin"}:
            raise ValidationError({"role": "Invalid role."})

        auth_response = supabase_admin().auth.admin.create_user(
            {
                "email": payload["email"],
                "password": payload["password"],
                "email_confirm": True,
                "user_metadata": {"role": role, "name": payload["name"]},
            }
        )
        user_id = auth_response.user.id
        profile = {
            "id": user_id,
            "name": payload["name"],
            "email": payload["email"],
            "role": role,
        }
        supabase_admin().table("users").insert(profile).execute()

        if role == "student":
            supabase_admin().table("students").insert(
                {
                    "user_id": user_id,
                    "department": payload.get("department", ""),
                    "semester": int(payload.get("semester") or 1),
                    "enrollment_number": payload.get("enrollment_number", ""),
                }
            ).execute()
        elif role == "faculty":
            supabase_admin().table("faculty").insert(
                {
                    "user_id": user_id,
                    "department": payload.get("department", ""),
                    "designation": payload.get("designation", "Teacher"),
                }
            ).execute()

        session = supabase_anon().auth.sign_in_with_password({"email": payload["email"], "password": payload["password"]})
        return created({"user": profile, "access_token": session.session.access_token})


class LoginView(APIView):
    def post(self, request):
        email = request.data.get("email")
        password = request.data.get("password")
        if not email or not password:
            raise ValidationError("Email and password are required.")
        session = supabase_anon().auth.sign_in_with_password({"email": email, "password": password})
        auth_user = session.user
        profile = supabase_admin().table("users").select("*").eq("id", auth_user.id).single().execute().data
        return ok({"user": profile, "access_token": session.session.access_token})


class LogoutView(APIView):
    def post(self, request):
        require_user(request)
        return ok({"message": "Client session cleared."})


class MeView(APIView):
    def get(self, request):
        return ok(require_user(request))
