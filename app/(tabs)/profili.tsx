import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { Alert, Linking, Pressable, StyleSheet, Switch, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ngjyrat } from "../../constants/ngjyrat";
import { serif } from "../../constants/shkronjat";
import { fshiKujtesat, kerkoLejen, kujteseAktive, njoftimProve, rifreskoKujtesat, ruajKujtesen } from "../../lib/kujtesa";
import { supabase } from "../../lib/supabase";

const QENDRA_PER_FALAS = 5;
const PRIVATESIA = "https://agnesahoti.github.io/projekti-im/privatesia.html";

export default function Profili() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [emri, setEmri] = useState("");
  const [numri, setNumri] = useState(0);
  const [kujtese, setKujtese] = useState(true);

  useEffect(() => {
    kujteseAktive().then(setKujtese);
  }, []);

  const ndryshoKujtesen = async (aktive: boolean) => {
    if (aktive && !(await kerkoLejen())) {
      Alert.alert("Njoftimet janë të bllokuara", "Lejo njoftimet për aplikacionin te Cilësimet e telefonit.");
      return;
    }
    setKujtese(aktive);
    await ruajKujtesen(aktive);
    await rifreskoKujtesat();
    if (aktive) njoftimProve();
  };

  useFocusEffect(
    useCallback(() => {
      (async () => {
        const { data: u } = await supabase.auth.getUser();
        setEmail(u.user?.email ?? "");
        if (u.user) {
          const { data: p } = await supabase
            .from("profilet")
            .select("emri")
            .eq("user_id", u.user.id)
            .maybeSingle();
          setEmri(p?.emri ?? "");
        }
        const { count } = await supabase
          .from("terminet")
          .select("id", { count: "exact", head: true });
        setNumri(count ?? 0);
      })();
    }, [])
  );

  const fshijLlogarine = () =>
    Alert.alert(
      "Fshij llogarinë",
      "Llogaria, profili dhe të gjitha terminet e tua do të fshihen përgjithmonë. Kjo nuk kthehet mbrapsht.",
      [
        { text: "Anulo", style: "cancel" },
        {
          text: "Fshije",
          style: "destructive",
          onPress: async () => {
            const { error } = await supabase.rpc("fshij_llogarine");
            if (error) {
              Alert.alert("Llogaria nuk u fshi", error.message);
              return;
            }
            await fshiKujtesat();
            await supabase.auth.signOut();
          },
        },
      ]
    );

  const pjesa = numri % QENDRA_PER_FALAS;
  const mbetur = QENDRA_PER_FALAS - pjesa;
  const inicialja = ((emri || email)[0] ?? "?").toUpperCase();

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.krye}>
        <View style={styles.avatar}>
          <Text style={styles.avatarTekst}>{inicialja}</Text>
        </View>
        {emri ? <Text style={styles.emriTekst}>{emri}</Text> : null}
        <Text style={styles.email}>{email}</Text>
      </View>

      <View style={styles.besnikeria}>
        <Text style={styles.besEtiketa}>KARTA E BESNIKËRISË</Text>
        <Text style={styles.besTitulli}>
          {mbetur === 1 ? "1 vizitë deri te shërbimi falas" : `${mbetur} vizita deri te shërbimi falas`}
        </Text>
        <View style={styles.pikat}>
          {Array.from({ length: QENDRA_PER_FALAS }, (_, i) => (
            <View key={i} style={[styles.pika, i < pjesa && styles.pikaPlot]} />
          ))}
        </View>
      </View>

      <View style={styles.menuja}>
        <Rresht ikona="person-outline" tekst="Ndrysho profilin" onPress={() => router.push("/redakto-profilin" as never)} />
        <Rresht ikona="calendar-outline" tekst="Terminet e mia" onPress={() => router.navigate("/terminet")} />
        <Rresht ikona="time-outline" tekst="Historiku i vizitave" onPress={() => router.push("/historiku" as never)} />
        <Rresht ikona="images-outline" tekst="Galeria" onPress={() => router.push("/galeria")} />
        <Rresht ikona="shield-checkmark-outline" tekst="Politika e privatësisë" onPress={() => Linking.openURL(PRIVATESIA)} />
        <View style={styles.rresht}>
          <Ionicons name="notifications-outline" size={22} color={ngjyrat.teksti} />
          <Text style={styles.rreshtTekst}>Kujtesë para terminit</Text>
          <Switch
            value={kujtese}
            onValueChange={ndryshoKujtesen}
            trackColor={{ true: ngjyrat.kryesore, false: ngjyrat.kufiriIErret }}
            thumbColor={ngjyrat.bardhe}
          />
        </View>
      </View>

      <Pressable style={styles.dalja} onPress={async () => {
          await fshiKujtesat();
          await supabase.auth.signOut();
        }} accessibilityRole="button">
        <Text style={styles.daljaTekst}>Dil nga llogaria</Text>
      </Pressable>

      <Pressable style={styles.fshije} onPress={fshijLlogarine} accessibilityRole="button">
        <Text style={styles.fshijeTekst}>Fshij llogarinë</Text>
      </Pressable>
    </SafeAreaView>
  );
}

function Rresht({ ikona, tekst, onPress }: { ikona: keyof typeof Ionicons.glyphMap; tekst: string; onPress: () => void }) {
  return (
    <Pressable style={styles.rresht} onPress={onPress} accessibilityRole="button">
      <Ionicons name={ikona} size={22} color={ngjyrat.teksti} />
      <Text style={styles.rreshtTekst}>{tekst}</Text>
      <Ionicons name="chevron-forward" size={20} color={ngjyrat.gri} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ngjyrat.sfondi, paddingHorizontal: 24 },
  krye: { alignItems: "center", gap: 10, marginTop: 24, marginBottom: 20 },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: ngjyrat.kryesoreEZbehte,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarTekst: { fontFamily: serif, fontSize: 34, color: ngjyrat.kryesoreEErret },
  emriTekst: { fontFamily: serif, fontSize: 22, color: ngjyrat.teksti },
  email: { fontSize: 15, fontWeight: "600", color: ngjyrat.teksti },
  besnikeria: { padding: 18, borderRadius: 22, backgroundColor: ngjyrat.naten, gap: 8 },
  besEtiketa: { fontSize: 11, fontWeight: "700", letterSpacing: 1.2, color: ngjyrat.tekstiNeNaten },
  besTitulli: { fontFamily: serif, fontSize: 20, color: ngjyrat.bardhe },
  pikat: { flexDirection: "row", gap: 10, marginTop: 4 },
  pika: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, borderColor: ngjyrat.tekstiNeNaten },
  pikaPlot: { backgroundColor: ngjyrat.kryesore, borderColor: ngjyrat.kryesore },
  menuja: {
    marginTop: 20,
    backgroundColor: ngjyrat.bardhe,
    borderWidth: 1,
    borderColor: ngjyrat.kufiri,
    borderRadius: 20,
    paddingHorizontal: 16,
  },
  rresht: { minHeight: 56, flexDirection: "row", alignItems: "center", gap: 14 },
  rreshtTekst: { flex: 1, fontSize: 15, fontWeight: "600", color: ngjyrat.teksti },
  dalja: {
    marginTop: 20,
    minHeight: 52,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: ngjyrat.kufiriIErret,
    backgroundColor: ngjyrat.bardhe,
    alignItems: "center",
    justifyContent: "center",
  },
  fshije: { minHeight: 44, alignItems: "center", justifyContent: "center", marginTop: 6 },
  fshijeTekst: { fontSize: 13, color: ngjyrat.gri, textDecorationLine: "underline" },
  daljaTekst: { fontSize: 15, fontWeight: "700", color: ngjyrat.gabim },
});