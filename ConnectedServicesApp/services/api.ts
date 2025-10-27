// Client -> Firebase Functions proxy (no secret keys in client)
const BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL || "http://localhost:5001/YOUR_PROJECT/us-central1/app";

export async function getWeather(lat: number, lon: number) {
  const res = await fetch(`${BASE_URL}/api/weather?lat=${lat}&lon=${lon}`);
  if (!res.ok) throw new Error(`Weather error: ${res.status}`);
  return res.json();
}
