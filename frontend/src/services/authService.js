import client from "../api/client";

export async function requestAuthToken(credentials) {
  const response = await client.post("/auth/token/", credentials);
  return response.data;
}

export async function registerUser(payload) {
  const response = await client.post("/auth/register/", payload);
  return response.data;
}
