from rest_framework import serializers

from apps.alarms.serializers import AlarmSerializer
from apps.common.constants import AlarmEventType

from .models import Device


class DeviceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Device
        fields = ["id", "user", "name", "device_uid", "is_active", "last_seen", "created_at", "updated_at"]
        read_only_fields = ["id", "user", "last_seen", "created_at", "updated_at"]


class DeviceHeartbeatSerializer(serializers.Serializer):
    device_uid = serializers.CharField(max_length=120)
    is_active = serializers.BooleanField(required=False, default=True)


class DeviceEventSerializer(serializers.Serializer):
    device_uid = serializers.CharField(max_length=120)
    alarm_id = serializers.IntegerField(required=False)
    event_type = serializers.ChoiceField(choices=AlarmEventType.choices)
    triggered_at = serializers.DateTimeField(required=False)
    metadata_json = serializers.JSONField(required=False)
