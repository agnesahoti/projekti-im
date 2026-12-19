import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import KthehuButon from "../components/KthehuButon";
import ShiriPoshte from "../components/ShiriPoshte";
import { ngjyrat } from "../constants/ngjyrat";
import { serif } from "../constants/shkronjat";
import { cmimiTekst, gjejSherbimin, kategorite, kohaTekst, sherbimet, type KategoriaId } from "../data/salloni";

export default function Sherbimet() {
  const router = useRouter();
  const { kategoria } = useLocalSearchParams<{ kategoria?: string }>();
  const fillimi = kategorite.some((k) => k.id === kategoria) ? (kategoria as KategoriaId) : kategorite[0].id;
  const [aktive, setAktive] = useState<KategoriaId>(fillimi);
  const [zgjedhur, setZgjedhur] = useState<string | null>(null);

  const lista = sherbimet.filter((s) => s.kategoria === aktive);
  const s = gjejSherbimin(zgjedhur ?? undefined);

  return (
    <View style={styles.container}>
      <SafeAreaView edges={["top"]} style={styles.krye}>
        <KthehuButon />
        <Text style={styles.titulli}>Zgjidh shërbimin</Text>
      </SafeAreaView>

      <View style={styles.pilulat}>
        {kategorite.map((k) => (
          <Pressable
            key={k.id}
            style={[styles.pilula, aktive === k.id && styles.pilulaAktive]}
            onPress={() => setAktive(k.id)}
            accessibilityRole="button"
          >
            <Text style={[styles.pilulaTekst, aktive === k.id && styles.pilulaTekstAktive]}>{k.emri}</Text>
          </Pressable>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.lista} showsVerticalScrollIndicator={false}>
        {lista.map((x) => {
          const ze = zgjedhur === x.id;
          return (
            <Pressable
              key={x.id}
              style={[styles.rreshti, ze && styles.rreshtiZgjedhur]}
              onPress={() => setZgjedhur(x.id)}
              accessibilityRole="radio"
              accessibilityState={{ selected: ze }}
            >
              <Image source={x.foto} style={styles.mini} contentFit="cover" contentPosition="top center" />
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={styles.emri}>{x.emri}</Text>
                <Text style={styles.meta}>
                  {kohaTekst(x.minuta)} · {cmimiTekst(x.cmimi)}
                </Text>
              </View>
              <Ionicons
                name={ze ? "radio-button-on" : "radio-button-off"}
                size={24}
                color={ze ? ngjyrat.kryesore : ngjyrat.kufiriIErret}
              />
            </Pressable>
          );
        })}
      </ScrollView>

      <ShiriPoshte
        permbledhja={s ? `${s.emri} · ${kohaTekst(s.minuta)} · ${cmimiTekst(s.cmimi)}` : "Zgjidh një shërbim për të vazhduar"}
        butoni="Vazhdo"
        onPress={() => {
          if (s) router.push({ pathname: "/specialisti", params: { sherbim: s.id } });
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ngjyrat.sfondi },
  krye: { paddingHorizontal: 24, paddingTop: 8, gap: 12 },
  titulli: { fontFamily: serif, fontSize: 28, color: ngjyrat.teksti },
  pilulat: { flexDirection: "row", gap: 8, paddingHorizontal: 24, marginVertical: 14 },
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
  lista: { paddingHorizontal: 24, paddingBottom: 16, gap: 10 },
  rreshti: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: ngjyrat.kufiri,
    backgroundColor: ngjyrat.bardhe,
  },
  rreshtiZgjedhur: { borderColor: ngjyrat.kryesore, backgroundColor: ngjyrat.kryesoreEZbehte },
  mini: { width: 56, height: 56, borderRadius: 16, backgroundColor: ngjyrat.fotoBosh },
  emri: { fontSize: 16, fontWeight: "700", color: ngjyrat.teksti },
  meta: { fontSize: 13, color: ngjyrat.gri },
});
