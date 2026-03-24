from django.db import models


class AlarmEventType(models.TextChoices):
    TRIGGERED = "TRIGGERED", "Triggered"
    SNOOZED_5 = "SNOOZED_5", "Snoozed 5"
    SNOOZED_10 = "SNOOZED_10", "Snoozed 10"
    DISMISSED = "DISMISSED", "Dismissed"
