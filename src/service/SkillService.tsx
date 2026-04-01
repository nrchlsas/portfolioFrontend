
const API_BASE_URL = 'http://localhost:8080/api';

const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`);
  }
  return response.json();
}

export const createCRUD = (endpoint: string) => ({
  getAll: () => apiFetch(endpoint),
  getById: (id: string) => apiFetch(`${endpoint}/${id}`),
  create: (data: any) =>
    apiFetch(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: string, data: any) =>
    apiFetch(`${endpoint}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    apiFetch(`${endpoint}/${id}`, {
      method: 'DELETE',
    }),
});