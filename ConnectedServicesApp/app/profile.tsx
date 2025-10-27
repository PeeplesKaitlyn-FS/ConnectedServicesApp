import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { signInEmailPassword, signOutUser, currentUser } from "@/services/auth";

export default function Profile() {
  const user = currentUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View className="flex-1 p-4 gap-3">
      <Text className="text-xl font-bold">Profile</Text>
      {user ? (
        <View className="gap-2">
          <Text className="font-medium">Signed in as: {user.email}</Text>
          <TouchableOpacity onPress={signOutUser} className="bg-neutral-900 px-4 py-3 rounded-xl">
            <Text className="text-white font-semibold">Sign Out</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View className="gap-2">
          <TextInput placeholder="Email" value={email} onChangeText={setEmail} className="border p-3 rounded-lg" autoCapitalize="none" />
          <TextInput placeholder="Password" value={password} onChangeText={setPassword} className="border p-3 rounded-lg" secureTextEntry />
          <TouchableOpacity onPress={() => signInEmailPassword(email, password)} className="bg-teal-600 px-4 py-3 rounded-xl">
            <Text className="text-white font-semibold">Sign In / Create</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
