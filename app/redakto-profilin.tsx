import { useEffect, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import KthehuButon from "../components/KthehuButon";
import { ngjyrat } from "../constants/ngjyrat";
import { serif } from "../constants/shkronjat";
import { supabase } from "../lib/supabase";

export default function RedaktoProfilin() {
  const [email, setEmail] = useState("");
  const [emri, setEmri] = useState("");
  const [telefoni, setTelefoni] = useState("");
  const [fjalekalimiRi, setFjalekalimiRi] = useState("");
  const [ruan, setRuan] = useState(false);

  useEffect(() => {
    (async () => {
      const { data: u } = await supabase.auth.getUser();
      setEmail(u.user?.email ?? "");
      if (!u.user) return;
      const { data } = await supabase
        .from("profilet")
        .select("emri, telefoni")
        .eq("user_id", u.user.id)
        .maybeSingle();
      setEmri(data?.emri ?? "");
      setTelefoni(data?.telefoni ?? "");
    })();
  }, []);

  const ruaj = async () => {
    setRuan(true);
    const { data: u } = await supabase.auth.getUser();
    if (!u.user) {
      setRuan(false);
      return;
    }
    const { error } = await supabase
      .from("profilet")
      .update({ emri: emri.trim() || null, telefoni: telefoni.trim() || null })
      .eq("user_id", u.user.id);
    setRuan(false);
    if (error) Alert.alert("Ruajtja dështoi", error.message);
    else Alert.alert("U ruajt", "Profili u përditësua.");
  };

  const ndryshoFjalekalimin = async () => {
    if (fjalekalimiRi.length < 6) {
      Alert.alert("Fjalëkalim i shkurtër", "Duhet të ketë të paktën 6 karaktere.");
      return;
    }
    const { error } = await supabase.auth.updateUser({ password: fjalekalimiRi });
    if (error) Alert.alert("Ndryshimi dështoi", error.message);
    else {
      setFjalekalimiRi("");
      Alert.alert("U ndryshua", "Fjalëkalimi u ndryshua.");
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.krye}>
        <KthehuButon />
        <Text style={styles.titulli}>Ndrysho profilin</Text>
      </View>

      <ScrollView contentContainerStyle={styles.forma} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Text style={styles.etiketa}>Email</Text>
        <View style={[styles.fusha, styles.fushaJoAktive]}>
          <Text style={styles.emailTekst}>{email}</Text>
        </View>

        <Text style={styles.etiketa}>Emri dhe mbiemri</Text>
        <TextInput
          style={styles.fusha}
          value={emri}
          onChangeText={setEmri}
          placeholder="p.sh. Arta Berisha"
          placeholderTextColor={ngjyrat.gri}
          autoCapitalize="words"
        />

        <Text style={styles.etiketa}>Numri i telefonit</Text>
        <TextInput
          style={styles.fusha}
          value={telefoni}
          onChangeText={setTelefoni}
          placeholder="+383 4X XXX XXX"
          placeholderTextColor={ngjyrat.gri}
          keyboardType="phone-pad"
        />

        <Pressable style={[styles.butoni, ruan && { opacity: 0.6 }]} onPress={ruaj} disabled={ruan} accessibilityRole="button">
          <Text style={styles.butoniTekst}>{ruan ? "Duke ruajtur..." : "Ruaj ndryshimet"}</Text>
        </Pressable>

        <Text style={[styles.seksioni, { marginTop: 24 }]}>Fjalëkalimi</Text>
        <TextInput
          style={styles.fusha}
          value={fjalekalimiRi}
          onChangeText={setFjalekalimiRi}
          placeholder="Fjalëkalimi i ri (min. 6 karaktere)"
          placeholderTextColor={ngjyrat.gri}
          secureTextEntry
          autoCapitalize="none"
        />
        <Pressable style={styles.butoniDyte} onPress={ndryshoFjalekalimin} accessibilityRole="button">
          <Text style={styles.butoniDyteTekst}>Ndrysho fjalëkalimin</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ngjyrat.sfondi, paddingHorizontal: 24 },
  krye: { gap: 12, marginTop: 8, marginBottom: 8 },
  titulli: { fontFamily: serif, fontSize: 28, color: ngjyrat.teksti },
  forma: { gap: 8, paddingBottom: 32 },
  etiketa: { fontSize: 13, fontWeight: "700", color: ngjyrat.gri, marginTop: 8 },
  seksioni: { fontFamily: serif, fontSize: 22, color: ngjyrat.teksti },
  fusha: {
    minHeight: 52,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: ngjyrat.kufiri,
    backgroundColor: ngjyrat.bardhe,
    paddingHorizontal: 14,
    fontSize: 15,
    color: ngjyrat.teksti,
  },
  fushaJoAktive: { backgroundColor: ngjyrat.joAktiv, justifyContent: "center" },
  emailTekst: { fontSize: 15, color: ngjyrat.gri },
  butoni: {
    minHeight: 52,
    borderRadius: 16,
    backgroundColor: ngjyrat.kryesore,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
  },
  butoniTekst: { color: ngjyrat.bardhe, fontSize: 16, fontWeight: "700" },
  butoniDyte: {
    minHeight: 52,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: ngjyrat.kryesore,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  butoniDyteTekst: { color: ngjyrat.kryesoreEErret, fontSize: 16, fontWeight: "700" },
});