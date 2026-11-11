import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ngjyrat } from "../../constants/ngjyrat";
import { supabase } from "../../lib/supabase";

type Termin = {
  id: number;
  biznes_emri: string;
  sherbimi: string;
  cmimi: string | null;
  data: string;
  ora: string;
};

export default function Terminet() {
  const router = useRouter();
  const [terminet, setTerminet] = useState<Termin[]>([]);
  const [email, setEmail] = useState("");
  const [gabim, setGabim] = useState<string | null>(null);

  const ngarko = useCallback(async () => {
    const { data: u } = await supabase.auth.getUser();
    setEmail(u.user?.email ?? "");
    // Pa filtër: RLS kthen vetëm terminet e përdoruesit të hyrë.
    const { data, error } = await supabase
      .from("terminet")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) setGabim(error.message);
    else {
      setGabim(null);
      setTerminet((data ?? []) as Termin[]);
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
      <View style={styles.krye}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={styles.titulli}>Terminet e mia</Text>
          <Text style={styles.email}>{email}</Text>
        </View>
        <Pressable style={styles.dalja} onPress={() => supabase.auth.signOut()}>
          <Text style={styles.daljaTekst}>Dil</Text>
        </Pressable>
      </View>

      {gabim ? <Text style={styles.gabim}>Gabim: {gabim}</Text> : null}

      <FlatList
        data={terminet}
        keyExtractor={(t) => String(t.id)}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.bosh}>
            <Ionicons name="calendar-outline" size={48} color={ngjyrat.gri} />
            <Text style={styles.boshTitulli}>Nuk ke asnjë termin</Text>
            <Pressable style={styles.butoni} onPress={() => router.navigate("/")}>
              <Text style={styles.butoniTekst}>Gjej një biznes</Text>
            </Pressable>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.karta}>
            <Text style={styles.biznesi}>{item.biznes_emri}</Text>
            <Text style={styles.info}>
              {item.data} · {item.ora}
            </Text>
            <Text style={styles.info}>
              {item.sherbimi}
              {item.cmimi ? ` · ${item.cmimi}` : ""}
            </Text>
            <Pressable style={styles.anulo} onPress={() => anulo(item.id)}>
              <Text style={styles.anuloTekst}>Anulo terminin</Text>
            </Pressable>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ngjyrat.sfondi, paddingHorizontal: 20 },
  krye: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 12, marginBottom: 16 },
  titulli: { fontSize: 26, fontWeight: "800", color: ngjyrat.teksti },
  email: { fontSize: 13, color: ngjyrat.gri },
  dalja: {
    minHeight: 44,
    paddingHorizontal: 18,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: ngjyrat.kufiri,
    backgroundColor: ngjyrat.bardhe,
    alignItems: "center",
    justifyContent: "center",
  },
  daljaTekst: { fontSize: 14, fontWeight: "700", color: ngjyrat.teksti },
  gabim: { color: "#B42318", marginBottom: 12 },
  bosh: { alignItems: "center", gap: 10, marginTop: 48 },
  boshTitulli: { fontSize: 18, fontWeight: "800", color: ngjyrat.teksti },
  butoni: {
    minHeight: 52,
    paddingHorizontal: 28,
    borderRadius: 16,
    backgroundColor: ngjyrat.kryesore,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  butoniTekst: { color: ngjyrat.bardhe, fontSize: 15, fontWeight: "800" },
  karta: {
    gap: 4,
    padding: 16,
    marginBottom: 12,
    backgroundColor: ngjyrat.bardhe,
    borderWidth: 1,
    borderColor: ngjyrat.kufiri,
    borderRadius: 18,
  },
  biznesi: { fontSize: 16, fontWeight: "800", color: ngjyrat.teksti },
  info: { fontSize: 14, fontWeight: "500", color: ngjyrat.griEErret },
  anulo: { marginTop: 8, minHeight: 44, justifyContent: "center" },
  anuloTekst: { fontSize: 14, fontWeight: "700", color: "#B42318" },
});