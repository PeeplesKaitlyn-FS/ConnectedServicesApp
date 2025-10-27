import * as Location from "expo-location";

export async function getCurrentPosition() {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== "granted") {
    throw new Error("Location permission denied");
  }
  return await Location.getCurrentPositionAsync({});
}
