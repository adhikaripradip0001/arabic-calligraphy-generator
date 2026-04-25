const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5000").replace(/\/$/, "");

export async function transliterateText(text) {
  const response = await fetch(`${API_BASE_URL}/api/transliterate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text }),
  });

  if (!response.ok) {
    throw new Error("Failed to transliterate text");
  }

  return response.json();
}

export { API_BASE_URL };
