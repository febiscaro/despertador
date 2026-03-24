from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import ActiveAlarmStatusAPIView, AlarmViewSet

router = DefaultRouter()
router.register("", AlarmViewSet, basename="alarms")

urlpatterns = [
    path("active/", ActiveAlarmStatusAPIView.as_view(), name="alarms-active-status"),
    path("", include(router.urls)),
]
