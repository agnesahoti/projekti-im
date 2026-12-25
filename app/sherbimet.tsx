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
import {
  cmimiPer,
  cmimiTekst,
  gjejSherbimin,
  kategorite,
  kohaTekst,
  sherbimet,
  specialistet,
  type KategoriaId,
} from "../data/salloni";

export default function Sherbimet() {
  const router = useRouter();
  const { kategoria, specialist } = useLocalSearchParams<{ kategoria?: string; specialist?: string }>();
  const sp = specialistet.find((x) => x.id === specialist);

  // Vetëm shërbimet që i bën specialistja e zgjedhur, me çmimet e saj.
  const tePrera = sherbimet.filter((s) => (sp ? s.cmimet[sp.id] !== undefined : true));
  const kats = kategorite.filter((k) => tePrera.some((s) => s.kategoria === k.id));
  const fillimi = kats.some((k) => k.id === kategoria) ? (kategoria as KategoriaId) : (kats[0]?.id ?? kategorite[0].id);
  const [aktive, setAktive] = useState<KategoriaId>(fillimi);
  const [zgjedhur, setZgjedhur] = useState<string | null>(null);

  const lista = tePrera.filter((s) => s.kategoria === aktive);
  const s = gjejSherbimin(zgjedhur ?? undefined);
  const cmimi = (x: (typeof sherbimet)[number]) => (sp ? cmimiTekst(cmimiPer(x, sp.id)) : "");

  return (
    <View style={styles.container}>
      <SafeAreaView edges={["top"]} style={styles.krye}>
        <KthehuButon />
        <Text style={styles.titulli}>Zgjidh shërbimin</Text>
        {sp ? <Text style={styles.nen}>Me {sp.emri}</Text> : null}
      </SafeAreaView>

      {kats.length > 1 ? (
        <View style={styles.pilulat}>
          {kats.map((k) => (
            <Pressable
              key={k.id}
              style={[styles.pilula, aktive === k.id && styles.pilulaAktive]}
              onPress={() => {
                setAktive(k.id);
                setZgjedhur(null);
              }}
              accessibilityRole="button"
            >
              <Text style={[styles.pilulaTekst, aktive === k.id && styles.pilulaTekstAktive]}>{k.emri}</Text>
            </Pressable>
          ))}
        </View>
      ) : (
        <View style={{ height: 14 }} />
      )}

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
                  {x.minuta ? `${kohaTekst(x.minuta)} · ` : ""}
                  {cmimi(x)}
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
        {aktive === "thonj" && sp?.shenimi ? <Text style={styles.shenim}>{sp.shenimi}</Text> : null}
      </ScrollView>

      <ShiriPoshte
        permbledhja={s ? `${s.emri} · ${cmimi(s)}` : "Zgjidh një shërbim për të vazhduar"}
        butoni="Vazhdo"
        onPress={() => {
          if (s && sp) router.push({ pathname: "/orari", params: { sherbim: s.id, specialist: sp.id } });
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ngjyrat.sfondi },
  krye: { paddingHorizontal: 24, paddingTop: 8, gap: 12 },
  titulli: { fontFamily: serif, fontSize: 28, color: ngjyrat.teksti },
  nen: { fontSize: 14, color: ngjyrat.gri, marginTop: -6 },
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
  shenim: { fontSize: 13, color: ngjyrat.gri, textAlign: "center", paddingTop: 4 },
});
