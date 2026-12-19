import { Image } from "expo-image";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import KthehuButon from "../components/KthehuButon";
import { ngjyrat } from "../constants/ngjyrat";
import { serif } from "../constants/shkronjat";
import { galeria, type FotoGalerie } from "../data/salloni";

const filtrat: { id: "te-gjitha" | FotoGalerie["kategoria"]; emri: string }[] = [
  { id: "te-gjitha", emri: "Të gjitha" },
  { id: "thonj", emri: "Thonj" },
  { id: "floke", emri: "Flokë" },
  { id: "qerpike", emri: "Qerpikë" },
  { id: "salloni", emri: "Salloni" },
];
const lartesite = [190, 150, 200];

export default function Galeria() {
  const [filtri, setFiltri] = useState<(typeof filtrat)[number]["id"]>("te-gjitha");
  const lista = galeria.filter((f) => filtri === "te-gjitha" || f.kategoria === filtri);
  const kolona = [lista.filter((_, i) => i % 2 === 0), lista.filter((_, i) => i % 2 === 1)];

  return (
    <View style={styles.container}>
      <SafeAreaView edges={["top"]} style={styles.krye}>
        <KthehuButon />
        <Text style={styles.titulli}>Punët tona</Text>
      </SafeAreaView>

      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtrat}>
          {filtrat.map((f) => (
            <Pressable
              key={f.id}
              style={[styles.pilula, filtri === f.id && styles.pilulaAktive]}
              onPress={() => setFiltri(f.id)}
              accessibilityRole="button"
            >
              <Text style={[styles.pilulaTekst, filtri === f.id && styles.pilulaTekstAktive]}>{f.emri}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.rrjeta} showsVerticalScrollIndicator={false}>
        {kolona.map((k, ki) => (
          <View key={ki} style={styles.kolona}>
            {k.map((f, i) => (
              <Image
                key={f.id}
                source={f.foto}
                style={[styles.foto, { height: lartesite[(i + ki) % lartesite.length] }]}
                contentFit="cover"
                contentPosition="top center"
                accessibilityLabel={f.pershkrimi}
              />
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ngjyrat.sfondi },
  krye: { paddingHorizontal: 24, paddingTop: 8, gap: 12 },
  titulli: { fontFamily: serif, fontSize: 28, color: ngjyrat.teksti },
  filtrat: { paddingHorizontal: 24, gap: 8, paddingVertical: 14 },
  pilula: {
    minHeight: 40,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: ngjyrat.joAktiv,
    alignItems: "center",
    justifyContent: "center",
  },
  pilulaAktive: { backgroundColor: ngjyrat.kryesore },
  pilulaTekst: { fontSize: 14, fontWeight: "700", color: ngjyrat.griEErret },
  pilulaTekstAktive: { color: ngjyrat.bardhe },
  rrjeta: { flexDirection: "row", gap: 10, paddingHorizontal: 24, paddingBottom: 32, alignItems: "flex-start" },
  kolona: { flex: 1, gap: 10 },
  foto: { width: "100%", borderRadius: 20, backgroundColor: ngjyrat.fotoBosh },
});
