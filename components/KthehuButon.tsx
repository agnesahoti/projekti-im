import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet } from "react-native";
import { ngjyrat } from "../constants/ngjyrat";

export default function KthehuButon() {
  const router = useRouter();
  return (
    <Pressable
      style={styles.butoni}
      onPress={() => router.back()}
      accessibilityRole="button"
      accessibilityLabel="Kthehu"
    >
      <Ionicons name="chevron-back" size={22} color={ngjyrat.teksti} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  butoni: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: ngjyrat.kufiri,
    backgroundColor: ngjyrat.bardhe,
    alignItems: "center",
    justifyContent: "center",
  },
});
