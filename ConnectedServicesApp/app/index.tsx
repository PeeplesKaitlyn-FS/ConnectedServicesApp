import { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, TouchableOpacity } from "react-native";
import { Link } from "expo-router";
import { getCurrentPosition } from "@/services/location";
import { getWeather } from "@/services/api";
import WeatherCard from "@/components/WeatherCard";

export default function Home() {
  const [coords, setCoords] = useState<{lat:number; lon:number} | null>(null);
  const [loading, setLoading] = useState(true);
  const [weather, setWeather] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const p = await getCurrentPosition();
        const c = { lat: p.coords.latitude, lon: p.coords.longitude };
        setCoords(c);
        const data = await getWeather(c.lat, c.lon);
        setWeather(data);
      } catch (e:any) {
        setError(e?.message ?? "Failed to load");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <View className="flex-1 items-center justify-center"><ActivityIndicator /></View>;
  if (error) return <View className="p-4"><Text className="text-red-600 font-semibold">Error: {error}</Text></View>;

  return (
    <View className="flex-1 p-4 gap-4">
      <WeatherCard weather={weather} />
      <View className="flex-row gap-3">
        <Link href="/camera" asChild><TouchableOpacity className="bg-teal-500 rounded-xl px-4 py-3"><Text className="text-white font-semibold">Camera & QR</Text></TouchableOpacity></Link>
        <Link href="/map" asChild><TouchableOpacity className="bg-teal-600 rounded-xl px-4 py-3"><Text className="text-white font-semibold">Map</Text></TouchableOpacity></Link>
        <Link href="/profile" asChild><TouchableOpacity className="bg-neutral-800 rounded-xl px-4 py-3"><Text className="text-white font-semibold">Profile</Text></TouchableOpacity></Link>
      </View>
    </View>
  );
}
