
const API_BASE_URL = "http://localhost:8080/api";

// Demo mode is used until the Java backend is connected.
export const DEMO_MODE = true;

export async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    },
    ...options
  });

  if (!response.ok) {
    throw new Error("Something went wrong while contacting the server.");
  }

  return response.json();
}
