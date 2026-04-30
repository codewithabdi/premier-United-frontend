const API_URL =
  `${import.meta.env.VITE_API_BASE_URL || "http://localhost:8081"}/api/v1/player`;

export async function getPlayers(team = "") {
  const url = team
    ? `${API_URL}?team=${encodeURIComponent(team)}`
    : API_URL;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Failed to fetch players");
    }

    return await response.json();
  } catch (error) {
    console.error("Fetch failed:", error);
    return [];
  }
}