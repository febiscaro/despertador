from django.contrib import admin

from .models import Device


@admin.register(Device)
class DeviceAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "user", "device_uid", "is_active", "last_seen")
    list_filter = ("is_active",)
    search_fields = ("name", "device_uid", "user__username")
