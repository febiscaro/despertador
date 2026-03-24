from django.utils import timezone

from .models import AlarmEvent


def log_alarm_event(*, user, alarm=None, event_type, metadata=None, device=None, triggered_at=None):
    return AlarmEvent.objects.create(
        user=user,
        alarm=alarm,
        device=device,
        event_type=event_type,
        metadata_json=metadata or {},
        triggered_at=triggered_at or timezone.now(),
    )
