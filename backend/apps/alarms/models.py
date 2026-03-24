from django.conf import settings
from django.db import models

from apps.common.constants import AlarmEventType


class Alarm(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="alarms")
    title = models.CharField(max_length=120)
    time = models.TimeField()
    enabled = models.BooleanField(default=True)
    snooze_enabled = models.BooleanField(default=True)
    snooze_minutes = models.PositiveSmallIntegerField(default=5)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["time", "id"]

    def __str__(self):
        return f"{self.title} ({self.time})"


class AlarmEvent(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="alarm_events")
    alarm = models.ForeignKey(Alarm, on_delete=models.SET_NULL, null=True, blank=True, related_name="events")
    device = models.ForeignKey("devices.Device", on_delete=models.SET_NULL, null=True, blank=True, related_name="events")
    event_type = models.CharField(max_length=20, choices=AlarmEventType.choices)
    triggered_at = models.DateTimeField()
    metadata_json = models.JSONField(default=dict, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-triggered_at", "-id"]

    def __str__(self):
        return f"{self.event_type} at {self.triggered_at}"
