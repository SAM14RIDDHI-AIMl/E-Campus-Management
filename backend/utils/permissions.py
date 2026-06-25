from rest_framework.exceptions import NotAuthenticated, PermissionDenied


def require_user(request):
    if not request.user_context:
        raise NotAuthenticated("Authentication required.")
    return request.user_context


def require_role(request, *roles):
    user = require_user(request)
    if user["role"] not in roles:
        raise PermissionDenied("You do not have permission to perform this action.")
    return user
