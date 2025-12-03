export const API_BASE = "https://jsonplaceholder.typicode.com"; 
// Replace with your real backend URL later

// ---------------------------
// GET request
// ---------------------------
export async function getUsers() {
  const response = await fetch(`${API_BASE}/users`);
  return response.json();
}

// ---------------------------
// POST request (login example)
// ---------------------------
export async function loginUser(email, password) {
  const response = await fetch(`${API_BASE}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  return response.json();
}
