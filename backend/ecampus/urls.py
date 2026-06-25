from django.urls import include, path

urlpatterns = [
    path("api/auth/", include("auth.urls")),
    path("api/", include("api.urls")),
]
