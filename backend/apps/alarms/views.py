from django.utils import timezone
from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.generics import ListAPIView
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.common.constants import AlarmEventType
from apps.common.utils import parse_iso_datetime

from .models import Alarm, AlarmEvent
from .serializers import AlarmActionSerializer, AlarmEventSerializer, AlarmSerializer
from .services import log_alarm_event


class AlarmViewSet(viewsets.ModelViewSet):
    serializer_class = AlarmSerializer

    def get_queryset(self):
        return Alarm.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    @action(detail=True, methods=["patch"])
    def toggle(self, request, pk=None):
        alarm = self.get_object()
        alarm.enabled = not alarm.enabled
        alarm.save(update_fields=["enabled", "updated_at"])
        return Response(self.get_serializer(alarm).data)

    @action(detail=True, methods=["patch"])
    def activate(self, request, pk=None):
        alarm = self.get_object()
        alarm.enabled = True
        alarm.save(update_fields=["enabled", "updated_at"])
        return Response(self.get_serializer(alarm).data)

    @action(detail=True, methods=["patch"])
    def deactivate(self, request, pk=None):
        alarm = self.get_object()
        alarm.enabled = False
        alarm.save(update_fields=["enabled", "updated_at"])
        return Response(self.get_serializer(alarm).data)

    @action(detail=True, methods=["post"])
    def trigger(self, request, pk=None):
        alarm = self.get_object()
        event = log_alarm_event(user=request.user, alarm=alarm, event_type=AlarmEventType.TRIGGERED)
        return Response(AlarmEventSerializer(event).data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=["post"])
    def snooze(self, request, pk=None):
        alarm = self.get_object()
        serializer = AlarmActionSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        minutes = serializer.validated_data.get("minutes", alarm.snooze_minutes)
        if minutes == 5:
            event_type = AlarmEventType.SNOOZED_5
        elif minutes == 10:
            event_type = AlarmEventType.SNOOZED_10
        else:
            return Response({"detail": "Invalid snooze minutes."}, status=status.HTTP_400_BAD_REQUEST)

        event = log_alarm_event(
            user=request.user,
            alarm=alarm,
            event_type=event_type,
            metadata={"minutes": minutes},
        )
        return Response(AlarmEventSerializer(event).data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=["post"])
    def dismiss(self, request, pk=None):
        alarm = self.get_object()
        event = log_alarm_event(user=request.user, alarm=alarm, event_type=AlarmEventType.DISMISSED)
        return Response(AlarmEventSerializer(event).data, status=status.HTTP_201_CREATED)


class ActiveAlarmStatusAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        now = timezone.localtime()
        alarms = Alarm.objects.filter(
            user=request.user,
            enabled=True,
            time__hour=now.hour,
            time__minute=now.minute,
        )
        return Response({"now": now, "alarms": AlarmSerializer(alarms, many=True).data})


class AlarmEventListAPIView(ListAPIView):
    serializer_class = AlarmEventSerializer

    def get_queryset(self):
        queryset = AlarmEvent.objects.filter(user=self.request.user).select_related("alarm", "device")

        start = parse_iso_datetime(self.request.query_params.get("start"))
        end = parse_iso_datetime(self.request.query_params.get("end"))

        if start:
            queryset = queryset.filter(triggered_at__gte=start)
        if end:
            queryset = queryset.filter(triggered_at__lte=end)

        event_type = self.request.query_params.get("event_type")
        if event_type:
            queryset = queryset.filter(event_type=event_type)

        return queryset


class AlarmHistorySummaryAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        events = AlarmEvent.objects.filter(user=request.user)
        return Response(
            {
                "total_events": events.count(),
                "triggered_count": events.filter(event_type=AlarmEventType.TRIGGERED).count(),
                "snoozed_5_count": events.filter(event_type=AlarmEventType.SNOOZED_5).count(),
                "snoozed_10_count": events.filter(event_type=AlarmEventType.SNOOZED_10).count(),
                "dismissed_count": events.filter(event_type=AlarmEventType.DISMISSED).count(),
            }
        )
