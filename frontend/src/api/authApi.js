import api from "./client";

export async function register(payload) {
  const { data } = await api.post("/auth/register/", payload, { headers: {} });
  return data;
}

export async function login(payload) {
  const { data } = await api.post("/auth/login/", payload, { headers: {} });
  return data;
}

export async function me() {
  const { data } = await api.get("/auth/me/");
  return data;
}
