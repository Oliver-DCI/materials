const WETTER_API =
  "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current_weather=true";
export async function getWeatherData() {
  // Beispiel: Berlin Daten von Open-Meteo
  const res = await fetch(WETTER_API);
  if (!res.ok) throw new Error("Wetter konnte nicht geladen werden");
  return res.json();
}
