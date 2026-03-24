import os
import random
import sys
from datetime import timedelta
from pathlib import Path

import django
from django.utils import timezone

BASE_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BASE_DIR))
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "vibrawake_api.settings")
django.setup()

from django.contrib.auth.models import User  # noqa: E402
from apps.alarms.models import Alarm  # noqa: E402
from apps.alarms.services import log_alarm_event  # noqa: E402
from apps.common.constants import AlarmEventType  # noqa: E402
from apps.devices.models import Device  # noqa: E402


def run():
    user, created = User.objects.get_or_create(
        username="demo",
        defaults={"email": "demo@vibrawake.local", "first_name": "Demo", "last_name": "User"},
    )
    if created:
        user.set_password("demo12345")
        user.save(update_fields=["password"])

    device, _ = Device.objects.get_or_create(
        user=user,
        device_uid="ESP32-DEMO-001",
        defaults={"name": "Pulseira Demo", "is_active": True},
    )

    base_times = ["06:30", "07:15", "08:00"]
    alarms = []
    for idx, t in enumerate(base_times, start=1):
        h, m = [int(x) for x in t.split(":")]
        alarm, _ = Alarm.objects.get_or_create(
            user=user,
            title=f"Alarme {idx}",
            time=f"{h:02d}:{m:02d}",
            defaults={"enabled": True, "snooze_enabled": True, "snooze_minutes": 5 if idx % 2 else 10},
        )
        alarms.append(alarm)

    now = timezone.now()
    event_types = [
        AlarmEventType.TRIGGERED,
        AlarmEventType.SNOOZED_5,
        AlarmEventType.SNOOZED_10,
        AlarmEventType.DISMISSED,
    ]
    for i in range(12):
        alarm = random.choice(alarms)
        event_type = random.choice(event_types)
        when = now - timedelta(hours=i)
        metadata = {"source": "seed", "sequence": i}
        if event_type in (AlarmEventType.SNOOZED_5, AlarmEventType.SNOOZED_10):
            metadata["minutes"] = 5 if event_type == AlarmEventType.SNOOZED_5 else 10

        log_alarm_event(
            user=user,
            alarm=alarm,
            event_type=event_type,
            metadata=metadata,
            device=device,
            triggered_at=when,
        )

    print("Seed complete. User: demo / Password: demo12345")


if __name__ == "__main__":
    run()
