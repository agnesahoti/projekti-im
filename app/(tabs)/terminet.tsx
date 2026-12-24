import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ngjyrat } from "../../constants/ngjyrat";
import { serif } from "../../constants/shkronjat";
import { radhaTani, salloni } from "../../data/salloni";
import { rifreskoKujtesat } from "../../lib/kujtesa";
import { supabase } from "../../lib/supabase";

type Termin = {
  id: number;
  biznes_emri: string;
  sherbimi: string;
  cmimi: string | null;
  data: string;
  ora: string;
  specialisti?: string | null;
};

export default function Terminet() {
  const router = useRouter();
  const [terminet, setTerminet] = useState<Termin[]>([]);
  const [gabim, setGabim] = useState<string | null>(null);

  const ngarko = useCallback(async () => {
    // Pa filtër: RLS kthen vetëm terminet e përdoruesit të hyrë.
    const { data, error } = await supabase
      .from("terminet")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) setGabim(error.message);
    else {
      setGabim(null);
      setTerminet((data ?? []) as Termin[]);
      rifreskoKujtesat();
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      ngarko();
    }, [ngarko])
  );

  const anulo = (id: number) => {
    Alert.alert("Anulo terminin", "A je i sigurt?", [
      { text: "Jo", style: "cancel" },
      {
        text: "Po, anulo",
        style: "destructive",
        onPress: async () => {
          await supabase.from("terminet").delete().eq("id", id);
          ngarko();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <Text style={styles.titulli}>Terminet e mia</Text>
      {gabim ? <Text style={styles.gabim}>Gabim: {gabim}</Text> : null}

      <FlatList
        data={terminet}
        keyExtractor={(t) => String(t.id)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
        ListEmptyComponent={
          <View style={styles.bosh}>
            <Ionicons name="calendar-outline" size={48} color={ngjyrat.gri} />
            <Text style={styles.boshTitulli}>Nuk ke asnjë termin</Text>
            <Pressable style={styles.butoni} onPress={() => router.push("/sherbimet")}>
              <Text style={styles.butoniTekst}>Rezervo tani</Text>
            </Pressable>
          </View>
        }
        renderItem={({ item, index }) => (
          <View>
            <View style={styles.karta}>
              <View style={styles.statusi}>
                <Ionicons name="checkmark-circle" size={20} color={ngjyrat.kryesoreEErret} />
                <Text style={styles.statusiTekst}>Termini u rezervua</Text>
              </View>
              <Text style={styles.biznesi}>{item.sherbimi}</Text>
              <Text style={styles.info}>
                {item.data} · {item.ora}
              </Text>
              {item.specialisti ? <Text style={styles.info}>Me {item.specialisti}</Text> : null}
              <Text style={styles.info}>
                {salloni.emri}
                {item.cmimi ? ` · ${item.cmimi}` : ""}
              </Text>
              <Text style={styles.info}>Pagesa: cash në sallon</Text>
              <Pressable style={styles.anulo} onPress={() => anulo(item.id)}>
                <Text style={styles.anuloTekst}>Anulo terminin</Text>
              </Pressable>
            </View>
            {index === 0 ? (
              <View style={styles.radha}>
                <Text style={styles.radhaEtiketa}>RADHA LIVE</Text>
                <Text style={styles.radhaTekst}>
                  {radhaTani.persona} persona para teje · ~{radhaTani.minuta} min
                </Text>
              </View>
            ) : null}
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ngjyrat.sfondi, paddingHorizontal: 24 },
  titulli: { fontFamily: serif, fontSize: 28, color: ngjyrat.teksti, marginTop: 12, marginBottom: 16 },
  gabim: { color: ngjyrat.gabim, marginBottom: 12 },
  bosh: { alignItems: "center", gap: 10, marginTop: 48 },
  boshTitulli: { fontSize: 18, fontWeight: "700", color: ngjyrat.teksti },
  butoni: {
    minHeight: 52,
    paddingHorizontal: 28,
    borderRadius: 16,
    backgroundColor: ngjyrat.kryesore,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  butoniTekst: { color: ngjyrat.bardhe, fontSize: 15, fontWeight: "700" },
  karta: {
    gap: 4,
    padding: 16,
    marginBottom: 12,
    backgroundColor: ngjyrat.bardhe,
    borderWidth: 1,
    borderColor: ngjyrat.kufiri,
    borderRadius: 20,
  },
  statusi: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 4 },
  statusiTekst: { fontSize: 13, fontWeight: "700", color: ngjyrat.kryesoreEErret },
  biznesi: { fontSize: 17, fontWeight: "700", color: ngjyrat.teksti },
  info: { fontSize: 14, color: ngjyrat.griEErret },
  anulo: { marginTop: 8, minHeight: 44, justifyContent: "center" },
  anuloTekst: { fontSize: 14, fontWeight: "700", color: ngjyrat.gabim },
  radha: {
    padding: 16,
    marginBottom: 12,
    borderRadius: 20,
    backgroundColor: ngjyrat.naten,
    gap: 4,
  },
  radhaEtiketa: { fontSize: 11, fontWeight: "700", letterSpacing: 1.2, color: ngjyrat.tekstiNeNaten },
  radhaTekst: { fontSize: 15, fontWeight: "600", color: ngjyrat.bardhe },
});