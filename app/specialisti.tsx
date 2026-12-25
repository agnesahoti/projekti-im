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
import { kategorite, sherbimet, specialistet, type KategoriaId } from "../data/salloni";

export default function Specialisti() {
  const router = useRouter();
  const { kategoria } = useLocalSearchParams<{ kategoria?: string }>();
  const kat = kategorite.find((k) => k.id === kategoria);

  const lista = specialistet.filter((x) => (kat ? x.kategorite.includes(kat.id as KategoriaId) : true));
  // Kur ka vetëm një specialiste, ajo është e zgjedhur që në fillim.
  const [zgjedhur, setZgjedhur] = useState<string | null>(lista.length === 1 ? lista[0].id : null);
  const sp = specialistet.find((x) => x.id === zgjedhur);

  const numri = (id: string) =>
    sherbimet.filter((s) => s.cmimet[id as keyof typeof s.cmimet] !== undefined && (!kat || s.kategoria === kat.id)).length;

  return (
    <View style={styles.container}>
      <SafeAreaView edges={["top"]} style={styles.krye}>
        <KthehuButon />
        <Text style={styles.titulli}>Zgjidh specialisten</Text>
        {kat ? <Text style={styles.nen}>{kat.emri}</Text> : null}
      </SafeAreaView>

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
              {x.foto ? (
                <Image source={x.foto} style={styles.avatar} contentFit="cover" />
              ) : (
                <View style={[styles.avatar, styles.avatarBosh]}>
                  <Text style={styles.inicialja}>{x.emri[0]}</Text>
                </View>
              )}
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={styles.emri}>{x.emri}</Text>
                <Text style={styles.meta}>{x.roli}</Text>
                <Text style={styles.numri}>{numri(x.id)} shërbime</Text>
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
        permbledhja={sp ? `Me ${sp.emri}` : "Zgjidh një specialiste për të vazhduar"}
        butoni="Vazhdo"
        onPress={() => {
          if (sp) router.push({ pathname: "/sherbimet", params: kat ? { specialist: sp.id, kategoria: kat.id } : { specialist: sp.id } });
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ngjyrat.sfondi },
  krye: { paddingHorizontal: 24, paddingTop: 8, gap: 12, paddingBottom: 12 },
  titulli: { fontFamily: serif, fontSize: 28, color: ngjyrat.teksti },
  nen: { fontSize: 14, color: ngjyrat.gri, marginTop: -6 },
  lista: { paddingHorizontal: 24, paddingBottom: 16, gap: 10 },
  rreshti: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: ngjyrat.kufiri,
    backgroundColor: ngjyrat.bardhe,
  },
  rreshtiZgjedhur: { borderColor: ngjyrat.kryesore, backgroundColor: ngjyrat.kryesoreEZbehte },
  avatar: { width: 56, height: 56, borderRadius: 28 },
  avatarBosh: { backgroundColor: ngjyrat.fotoBosh, alignItems: "center", justifyContent: "center" },
  inicialja: { fontFamily: serif, fontSize: 24, color: ngjyrat.kryesoreEErret },
  emri: { fontSize: 16, fontWeight: "700", color: ngjyrat.teksti },
  meta: { fontSize: 13, color: ngjyrat.gri },
  numri: { fontSize: 12, fontWeight: "700", color: ngjyrat.kryesoreEErret },
});