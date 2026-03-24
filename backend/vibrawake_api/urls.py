from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/auth/", include("apps.accounts.urls")),
    path("api/alarms/", include("apps.alarms.urls")),
    path("api/history/", include("apps.alarms.history_urls")),
    path("api/iot/", include("apps.devices.urls")),
]
