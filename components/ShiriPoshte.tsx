import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ngjyrat } from "../constants/ngjyrat";

type Props = {
  permbledhja: string;
  butoni: string;
  onPress: () => void;
  ngarkon?: boolean;
};

// Shiriti i bardhë poshtë ekranit: përmbledhja dhe butoni kryesor.
export default function ShiriPoshte({ permbledhja, butoni, onPress, ngarkon }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.shiriti, { paddingBottom: insets.bottom + 14 }]}>
      <Text style={styles.permbledhja}>{permbledhja}</Text>
      <Pressable style={styles.butoni} onPress={onPress} disabled={ngarkon} accessibilityRole="button">
        {ngarkon ? (
          <ActivityIndicator color={ngjyrat.bardhe} />
        ) : (
          <Text style={styles.butoniTekst}>{butoni}</Text>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  shiriti: {
    paddingTop: 14,
    paddingHorizontal: 24,
    gap: 10,
    backgroundColor: ngjyrat.bardhe,
    borderTopWidth: 1,
    borderTopColor: ngjyrat.kufiri,
  },
  permbledhja: { fontSize: 13, lineHeight: 18, textAlign: "center", color: ngjyrat.gri },
  butoni: {
    minHeight: 56,
    borderRadius: 18,
    backgroundColor: ngjyrat.kryesore,
    alignItems: "center",
    justifyContent: "center",
  },
  butoniTekst: { color: ngjyrat.bardhe, fontSize: 16, fontWeight: "700" },
});
