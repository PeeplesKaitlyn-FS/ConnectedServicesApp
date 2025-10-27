import { useEffect, useState } from "react";
import { View, Text, Platform } from "react-native";
import { getCurrentPosition } from "@/services/location";

let WebMap: any = null;
if (Platform.OS === "web") {
  // lazy import pigeon-maps on web
  WebMap = require("pigeon-maps").Map;
  var Marker = require("pigeon-maps").Marker;
}

export default function MapScreen() {
  const [coords, setCoords] = useState<{lat:number; lon:number} | null>(null);

  useEffect(() => {
    (async () => {
      const p = await getCurrentPosition();
      setCoords({ lat: p.coords.latitude, lon: p.coords.longitude });
    })();
  }, []);

  if (!coords) return <View className="flex-1 items-center justify-center"><Text>Loading location…</Text></View>;

  if (Platform.OS === "web" && WebMap) {
    return (
      <View className="flex-1">
        <WebMap defaultCenter={[coords.lat, coords.lon]} defaultZoom={13} className="w-full h-full">
          <Marker width={40} anchor={[coords.lat, coords.lon]} />
        </WebMap>
      </View>
    );
  }

  // Native: show simple map placeholder to avoid adding heavy native config here
  // (In a full build, import MapView from 'react-native-maps' and render <MapView ... />)
  return (
    <View className="flex-1 items-center justify-center p-6">
      <Text className="text-lg font-semibold">Map (native)</Text>
      <Text>Lat: {coords.lat.toFixed(5)} | Lon: {coords.lon.toFixed(5)}</Text>
      <Text className="mt-2 opacity-70">Install and configure react-native-maps for native maps.</Text>
    </View>
  );
}
