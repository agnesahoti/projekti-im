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
import { gjejSherbimin, specialistet } from "../data/salloni";

export default function Specialisti() {
  const router = useRouter();
  const { sherbim } = useLocalSearchParams<{ sherbim?: string }>();
  const s = gjejSherbimin(sherbim);
  const [zgjedhur, setZgjedhur] = useState<string | null>(null);

  const lista = specialistet.filter((x) => (s ? x.kategorite.includes(s.kategoria) : true));
  const sp = specialistet.find((x) => x.id === zgjedhur);

  return (
    <View style={styles.container}>
      <SafeAreaView edges={["top"]} style={styles.krye}>
        <KthehuButon />
        <Text style={styles.titulli}>Cilado që është e lirë</Text>
        {s ? <Text style={styles.nen}>{s.emri}</Text> : null}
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
                <Text style={styles.termini}>Termini i parë: {x.terminiPare}</Text>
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
          if (sp && s) router.push({ pathname: "/orari", params: { sherbim: s.id, specialist: sp.id } });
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
  termini: { fontSize: 12, fontWeight: "700", color: ngjyrat.kryesoreEErret },
});
