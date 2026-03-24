from django.utils import timezone
from rest_framework import permissions, status, viewsets
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.alarms.models import Alarm
from apps.alarms.serializers import AlarmEventSerializer, AlarmSerializer
from apps.alarms.services import log_alarm_event

from .models import Device
from .serializers import DeviceEventSerializer, DeviceHeartbeatSerializer, DeviceSerializer


class DeviceViewSet(viewsets.ModelViewSet):
    serializer_class = DeviceSerializer

    def get_queryset(self):
        return Device.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class DeviceAlarmSyncAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        device_uid = request.query_params.get("device_uid")
        device = None
        if device_uid:
            device, _ = Device.objects.get_or_create(
                device_uid=device_uid,
                defaults={"user": request.user, "name": f"ESP32-{device_uid[-4:]}"},
            )
            if device.user_id != request.user.id:
                return Response({"detail": "Device belongs to another user."}, status=status.HTTP_403_FORBIDDEN)

        alarms = Alarm.objects.filter(user=request.user, enabled=True)
        return Response(
            {
                "synced_at": timezone.now(),
                "device": DeviceSerializer(device).data if device else None,
                "alarms": AlarmSerializer(alarms, many=True).data,
            }
        )


class DeviceEventIngestAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        serializer = DeviceEventSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        payload = serializer.validated_data
        try:
            device = Device.objects.get(device_uid=payload["device_uid"], user=request.user)
        except Device.DoesNotExist:
            return Response({"detail": "Device not found for this user."}, status=status.HTTP_404_NOT_FOUND)

        alarm = None
        alarm_id = payload.get("alarm_id")
        if alarm_id:
            alarm = Alarm.objects.filter(id=alarm_id, user=request.user).first()

        event = log_alarm_event(
            user=request.user,
            alarm=alarm,
            event_type=payload["event_type"],
            metadata=payload.get("metadata_json", {}),
            device=device,
            triggered_at=payload.get("triggered_at") or timezone.now(),
        )

        return Response(AlarmEventSerializer(event).data, status=status.HTTP_201_CREATED)


class DeviceHeartbeatAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        serializer = DeviceHeartbeatSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        payload = serializer.validated_data

        try:
            device = Device.objects.get(device_uid=payload["device_uid"], user=request.user)
        except Device.DoesNotExist:
            return Response({"detail": "Device not found for this user."}, status=status.HTTP_404_NOT_FOUND)

        device.last_seen = timezone.now()
        device.is_active = payload.get("is_active", True)
        device.save(update_fields=["last_seen", "is_active", "updated_at"])

        return Response(DeviceSerializer(device).data)
