import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ngjyrat } from "../constants/ngjyrat";
import { supabase } from "../lib/supabase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [fjalekalimi, setFjalekalimi] = useState("");
  const [ngarkon, setNgarkon] = useState(false);

  const hyr = async () => {
    setNgarkon(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password: fjalekalimi,
    });
    setNgarkon(false);
    if (error) Alert.alert("Hyrja dështoi", error.message);
  };

  const krijo = async () => {
    setNgarkon(true);
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password: fjalekalimi,
    });
    setNgarkon(false);
    if (error) Alert.alert("Regjistrimi dështoi", error.message);
    else if (!data.session) Alert.alert("Kontrollo email-in", "Konfirmo adresën, pastaj hyr.");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.forma}>
        <Text style={styles.titulli}>Rezervo Online</Text>
        <Text style={styles.nentitulli}>Hyr ose krijo llogari</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor={ngjyrat.gri}
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
          accessibilityLabel="Email"
        />
        <TextInput
          style={styles.input}
          placeholder="Fjalëkalimi (min. 6 shkronja)"
          placeholderTextColor={ngjyrat.gri}
          secureTextEntry
          value={fjalekalimi}
          onChangeText={setFjalekalimi}
          accessibilityLabel="Fjalëkalimi"
        />

        <Pressable style={styles.butoni} onPress={hyr} disabled={ngarkon}>
          <Text style={styles.butoniTekst}>{ngarkon ? "Prit..." : "Hyr"}</Text>
        </Pressable>
        <Pressable style={styles.butoniDytesor} onPress={krijo} disabled={ngarkon}>
          <Text style={styles.butoniDytesorTekst}>Krijo llogari</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ngjyrat.sfondi, justifyContent: "center" },
  forma: { padding: 24, gap: 12 },
  titulli: { fontSize: 30, fontWeight: "800", color: ngjyrat.teksti },
  nentitulli: { fontSize: 15, color: ngjyrat.gri, marginBottom: 12 },
  input: {
    height: 52,
    paddingHorizontal: 16,
    backgroundColor: ngjyrat.bardhe,
    borderWidth: 1,
    borderColor: ngjyrat.kufiri,
    borderRadius: 16,
    fontSize: 15,
    color: ngjyrat.teksti,
  },
  butoni: {
    minHeight: 54,
    borderRadius: 16,
    backgroundColor: ngjyrat.kryesore,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  butoniTekst: { color: ngjyrat.bardhe, fontSize: 16, fontWeight: "800" },
  butoniDytesor: {
    minHeight: 54,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: ngjyrat.kufiri,
    backgroundColor: ngjyrat.bardhe,
    alignItems: "center",
    justifyContent: "center",
  },
  butoniDytesorTekst: { fontSize: 15, fontWeight: "700", color: ngjyrat.teksti },
});