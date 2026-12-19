import { StyleSheet, View } from "react-native";

type Props = { lartesia?: number; shtresa?: number; fundi?: number };

export default function Mjegulla({ lartesia = 240, shtresa = 10, fundi = 0.85 }: Props) {
  return (
    <View pointerEvents="none" style={[styles.kutia, { height: lartesia }]}>
      {Array.from({ length: shtresa }, (_, i) => (
        <View
          key={i}
          style={{
            flex: 1,
            backgroundColor: `rgba(42,26,33,${(fundi * (i + 1)) / shtresa})`,
          }}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  kutia: { position: "absolute", left: 0, right: 0, bottom: 0 },
});
