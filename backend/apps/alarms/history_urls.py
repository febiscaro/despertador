from django.urls import path

from .views import AlarmEventListAPIView, AlarmHistorySummaryAPIView

urlpatterns = [
    path("events/", AlarmEventListAPIView.as_view(), name="alarm-events-list"),
    path("summary/", AlarmHistorySummaryAPIView.as_view(), name="alarm-events-summary"),
]
