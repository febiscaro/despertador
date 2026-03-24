import api from "./client";

export async function listAlarms() {
  const { data } = await api.get("/alarms/");
  return data;
}

export async function getAlarm(id) {
  const { data } = await api.get(`/alarms/${id}/`);
  return data;
}

export async function createAlarm(payload) {
  const { data } = await api.post("/alarms/", payload);
  return data;
}

export async function updateAlarm(id, payload) {
  const { data } = await api.put(`/alarms/${id}/`, payload);
  return data;
}

export async function deleteAlarm(id) {
  await api.delete(`/alarms/${id}/`);
}

export async function toggleAlarm(id) {
  const { data } = await api.patch(`/alarms/${id}/toggle/`);
  return data;
}

export async function triggerAlarm(id) {
  const { data } = await api.post(`/alarms/${id}/trigger/`);
  return data;
}

export async function snoozeAlarm(id, minutes) {
  const { data } = await api.post(`/alarms/${id}/snooze/`, { minutes });
  return data;
}

export async function dismissAlarm(id) {
  const { data } = await api.post(`/alarms/${id}/dismiss/`);
  return data;
}

export async function getActiveAlarms() {
  const { data } = await api.get("/alarms/active/");
  return data;
}
