import { useEffect, useRef, useState } from "react";
import { View, Text, TouchableOpacity, Image, Platform } from "react-native";
import { Camera, CameraType } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import { BarCodeScanner } from "expo-barcode-scanner";
import { saveQRHistory } from "@/services/firestore";

export default function CameraScreen() {
  const [perm, requestPerm] = Camera.useCameraPermissions();
  const [qrPerm, requestQRPerm] = BarCodeScanner.usePermissions();
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [scanData, setScanData] = useState<string | null>(null);
  const cameraRef = useRef<Camera | null>(null);

  useEffect(() => {
    if (!perm?.granted) requestPerm();
    if (!qrPerm?.granted) requestQRPerm();
  }, []);

  const takePhoto = async () => {
    if (!cameraRef.current) return;
    const pic = await cameraRef.current.takePictureAsync({ quality: 0.7, exif: true });
    setPhotoUri(pic.uri);
  };

  const pickFromGallery = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images });
    if (!res.canceled) {
      setPhotoUri(res.assets[0].uri);
    }
  };

  const onBarCodeScanned = async ({ data }: { data: string }) => {
    setScanData(data);
    await saveQRHistory({ data, scannedAt: Date.now() });
  };

  return (
    <View className="flex-1 p-4 gap-4">
      {perm?.granted ? (
        <Camera ref={r => (cameraRef.current = r)} style={{ flex: 1 }} type={CameraType.back}>
          <View className="absolute bottom-4 left-0 right-0 items-center gap-3">
            <TouchableOpacity onPress={takePhoto} className="bg-teal-500 px-4 py-3 rounded-xl">
              <Text className="text-white font-semibold">Take Photo</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={pickFromGallery} className="bg-neutral-900 px-4 py-3 rounded-xl">
              <Text className="text-white font-semibold">Pick from Gallery</Text>
            </TouchableOpacity>
          </View>
        </Camera>
      ) : (
        <Text>Requesting camera permission…</Text>
      )}
      {qrPerm?.granted && (
        <View className="h-48 overflow-hidden rounded-xl border border-neutral-200">
          <BarCodeScanner style={{ flex: 1 }} onBarCodeScanned={onBarCodeScanned} />
        </View>
      )}
      {photoUri && <Image source={{ uri: photoUri }} style={{ height: 200, borderRadius: 12 }} />}
      {scanData && <Text className="font-medium">Scanned QR: <Text className="font-bold">{scanData}</Text></Text>}
    </View>
  );
}
