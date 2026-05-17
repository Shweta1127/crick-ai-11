export async function getWeatherConditions(venue: string) {
  // Mock weather conditions
  return {
    temperature: 28,
    humidity: 85,
    dewExpected: true,
    dewFactor: "High - ball will skid on, difficult to grip for spinners.",
    precipitationChance: 0
  };
}
