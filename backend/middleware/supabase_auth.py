from services.supabase_client import supabase_admin


class SupabaseAuthMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        request.user_context = None
        header = request.headers.get("Authorization", "")
        if header.startswith("Bearer "):
            token = header.split(" ", 1)[1]
            try:
                auth_user = supabase_admin().auth.get_user(token).user
                profile = (
                    supabase_admin()
                    .table("users")
                    .select("*")
                    .eq("id", auth_user.id)
                    .single()
                    .execute()
                    .data
                )
                request.user_context = profile
            except Exception:
                request.user_context = None
        return self.get_response(request)
