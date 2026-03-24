from django.contrib import admin

from .models import Alarm, AlarmEvent


@admin.register(Alarm)
class AlarmAdmin(admin.ModelAdmin):
    list_display = ("id", "title", "user", "time", "enabled", "snooze_enabled", "snooze_minutes")
    list_filter = ("enabled", "snooze_enabled", "snooze_minutes")
    search_fields = ("title", "user__username", "user__email")


@admin.register(AlarmEvent)
class AlarmEventAdmin(admin.ModelAdmin):
    list_display = ("id", "event_type", "user", "alarm", "device", "triggered_at")
    list_filter = ("event_type",)
    search_fields = ("user__username", "alarm__title", "device__device_uid")
