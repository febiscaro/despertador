from django.utils import timezone
from rest_framework import serializers

from apps.common.constants import AlarmEventType

from .models import Alarm, AlarmEvent


class AlarmSerializer(serializers.ModelSerializer):
    class Meta:
        model = Alarm
        fields = [
            "id",
            "user",
            "title",
            "time",
            "enabled",
            "snooze_enabled",
            "snooze_minutes",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "user", "created_at", "updated_at"]

    def validate_snooze_minutes(self, value):
        if value not in (5, 10):
            raise serializers.ValidationError("Snooze must be 5 or 10 minutes.")
        return value

    def validate(self, attrs):
        snooze_enabled = attrs.get("snooze_enabled", getattr(self.instance, "snooze_enabled", True))
        snooze_minutes = attrs.get("snooze_minutes", getattr(self.instance, "snooze_minutes", 5))
        if not snooze_enabled:
            attrs["snooze_minutes"] = snooze_minutes
        return attrs


class AlarmEventSerializer(serializers.ModelSerializer):
    alarm_title = serializers.CharField(source="alarm.title", read_only=True)

    class Meta:
        model = AlarmEvent
        fields = [
            "id",
            "user",
            "alarm",
            "alarm_title",
            "device",
            "event_type",
            "triggered_at",
            "metadata_json",
            "created_at",
        ]
        read_only_fields = ["id", "user", "created_at", "alarm_title"]


class AlarmActionSerializer(serializers.Serializer):
    minutes = serializers.IntegerField(required=False)

    def validate_minutes(self, value):
        if value not in (5, 10):
            raise serializers.ValidationError("Minutes must be 5 or 10.")
        return value


class ActiveAlarmSerializer(serializers.Serializer):
    now = serializers.DateTimeField(default=timezone.now)
    alarms = AlarmSerializer(many=True)
