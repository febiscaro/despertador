from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import DeviceAlarmSyncAPIView, DeviceEventIngestAPIView, DeviceHeartbeatAPIView, DeviceViewSet

router = DefaultRouter()
router.register("devices", DeviceViewSet, basename="devices")

urlpatterns = [
    path("", include(router.urls)),
    path("sync/", DeviceAlarmSyncAPIView.as_view(), name="iot-sync"),
    path("events/", DeviceEventIngestAPIView.as_view(), name="iot-events"),
    path("heartbeat/", DeviceHeartbeatAPIView.as_view(), name="iot-heartbeat"),
]
