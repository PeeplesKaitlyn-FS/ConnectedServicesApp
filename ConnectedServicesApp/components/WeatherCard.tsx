import { View, Text } from "react-native";

export default function WeatherCard({ weather }: { weather: any }) {
  if (!weather) return null;
  return (
    <View className="rounded-2xl border border-neutral-200 p-4">
      <Text className="text-lg font-semibold">Current Weather</Text>
      <Text className="mt-1">Location: {weather?.name ?? weather?.city ?? "—"}</Text>
      <Text>Temp: {weather?.main?.temp ?? weather?.temp}°</Text>
      <Text>Conditions: {weather?.weather?.[0]?.description ?? "—"}</Text>
    </View>
  );
}
