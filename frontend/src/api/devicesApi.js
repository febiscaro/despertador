import api from "./client";

export async function listDevices() {
  const { data } = await api.get("/iot/devices/");
  return data;
}

export async function syncDevice(device_uid) {
  const { data } = await api.get(`/iot/sync/?device_uid=${encodeURIComponent(device_uid)}`);
  return data;
}
