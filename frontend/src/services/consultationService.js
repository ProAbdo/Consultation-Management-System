import client from "../api/client";

export async function getConsultations(params = {}) {
  const response = await client.get("/consultations/", { params });
  return response.data;
}

export async function createConsultation(data) {
  const response = await client.post("/consultations/", data);
  return response.data;
}

export async function generateSummary(id) {
  const response = await client.post(`/consultations/${id}/generate-summary/`);
  return response.data;
}
