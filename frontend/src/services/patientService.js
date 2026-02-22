import client from "../api/client";

export async function getPatients(params = {}) {
  const response = await client.get("/patients/", { params });
  return response.data;
}

export async function createPatient(data) {
  const response = await client.post("/patients/", data);
  return response.data;
}
