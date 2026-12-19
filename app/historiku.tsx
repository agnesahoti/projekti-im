import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import KthehuButon from "../components/KthehuButon";
import { ngjyrat } from "../constants/ngjyrat";
import { serif } from "../constants/shkronjat";
import { supabase } from "../lib/supabase";

type Vizite = {
  id: number;
  sherbimi: string;
  cmimi: string | null;
  data: string;
  ora: string;
  specialisti?: string | null;
  created_at: string;
};

// "14 €" -> 14
function numriNgaCmimi(c: string | null): number {
  const n = parseFloat((c ?? "").replace(",", "."));
  return Number.isNaN(n) ? 0 : n;
}

export default function Historiku() {
  const [vizitat, setVizitat] = useState<Vizite[]>([]);
  const [gabim, setGabim] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      (async () => {
        // RLS kthen vetëm vizitat e përdoruesit të hyrë.
        const { data, error } = await supabase
          .from("terminet")
          .select("*")
          .order("created_at", { ascending: false });
        if (error) setGabim(error.message);
        else {
          setGabim(null);
          setVizitat((data ?? []) as Vizite[]);
        }
      })();
    }, [])
  );

  const total = vizitat.reduce((s, v) => s + numriNgaCmimi(v.cmimi), 0);

  return (
    <View style={styles.container}>
      <SafeAreaView edges={["top"]} style={styles.krye}>
        <KthehuButon />
        <Text style={styles.titulli}>Historiku i vizitave</Text>
      </SafeAreaView>

      <View style={styles.permbledhja}>
        <View style={styles.statistika}>
          <Text style={styles.numri}>{vizitat.length}</Text>
          <Text style={styles.etiketa}>vizita</Text>
        </View>
        <View style={styles.ndarja} />
        <View style={styles.statistika}>
          <Text style={styles.numri}>{total} €</Text>
          <Text style={styles.etiketa}>gjithsej</Text>
        </View>
      </View>

      {gabim ? <Text style={styles.gabim}>Gabim: {gabim}</Text> : null}

      <FlatList
        data={vizitat}
        keyExtractor={(v) => String(v.id)}
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.bosh}>
            <Ionicons name="time-outline" size={44} color={ngjyrat.gri} />
            <Text style={styles.boshTekst}>Ende nuk ke asnjë vizitë</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.rreshti}>
            <View style={styles.ikona}>
              <Ionicons name="sparkles-outline" size={20} color={ngjyrat.kryesoreEErret} />
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={styles.emri}>{item.sherbimi}</Text>
              <Text style={styles.meta}>
                {item.data} · {item.ora}
                {item.specialisti ? ` · ${item.specialisti}` : ""}
              </Text>
            </View>
            <Text style={styles.cmimi}>{item.cmimi ?? ""}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ngjyrat.sfondi },
  krye: { paddingHorizontal: 24, paddingTop: 8, gap: 12, paddingBottom: 12 },
  titulli: { fontFamily: serif, fontSize: 28, color: ngjyrat.teksti },
  permbledhja: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 24,
    marginBottom: 16,
    padding: 18,
    borderRadius: 22,
    backgroundColor: ngjyrat.naten,
  },
  statistika: { flex: 1, alignItems: "center", gap: 2 },
  ndarja: { width: 1, height: 40, backgroundColor: ngjyrat.tekstiNeNaten, opacity: 0.35 },
  numri: { fontFamily: serif, fontSize: 28, color: ngjyrat.bardhe },
  etiketa: { fontSize: 12, fontWeight: "700", letterSpacing: 1, color: ngjyrat.tekstiNeNaten },
  gabim: { color: ngjyrat.gabim, marginHorizontal: 24, marginBottom: 8 },
  lista: { paddingHorizontal: 24, paddingBottom: 32, gap: 10 },
  bosh: { alignItems: "center", gap: 10, marginTop: 40 },
  boshTekst: { fontSize: 16, fontWeight: "700", color: ngjyrat.teksti },
  rreshti: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: ngjyrat.kufiri,
    backgroundColor: ngjyrat.bardhe,
  },
  ikona: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: ngjyrat.kryesoreEZbehte,
    alignItems: "center",
    justifyContent: "center",
  },
  emri: { fontSize: 15, fontWeight: "700", color: ngjyrat.teksti },
  meta: { fontSize: 13, color: ngjyrat.gri },
  cmimi: { fontSize: 15, fontWeight: "700", color: ngjyrat.kryesoreEErret },
});