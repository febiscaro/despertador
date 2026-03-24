import api from "./client";

export async function listEvents(filters = {}) {
  const params = new URLSearchParams();
  if (filters.start) params.set("start", filters.start);
  if (filters.end) params.set("end", filters.end);
  if (filters.event_type) params.set("event_type", filters.event_type);
  const suffix = params.toString() ? `?${params}` : "";
  const { data } = await api.get(`/history/events/${suffix}`);
  return data;
}

export async function getEventsSummary() {
  const { data } = await api.get("/history/summary/");
  return data;
}
