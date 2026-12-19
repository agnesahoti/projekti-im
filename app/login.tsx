import { Image } from "expo-image";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Mjegulla from "../components/Mjegulla";
import { ngjyrat } from "../constants/ngjyrat";
import { serif } from "../constants/shkronjat";
import { fotot } from "../data/fotot";
import { salloni } from "../data/salloni";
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
    <View style={styles.container}>
      <View style={styles.foto}>
        <Image source={fotot.thonjNgjyra} style={StyleSheet.absoluteFill} contentFit="cover" />
        <Mjegulla lartesia={170} />
        <View style={styles.fotoTekst}>
          <Text style={styles.etiketa}>{salloni.emri.toUpperCase()}</Text>
          <Text style={styles.titulli}>Thonj, flokë dhe qerpikë të përsosur</Text>
        </View>
      </View>

      <SafeAreaView edges={["bottom"]} style={styles.forma}>
        <Text style={styles.nentitulli}>Hyr ose krijo llogari për të rezervuar</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor={ngjyrat.gri}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
          accessibilityLabel="Email"
        />
        <TextInput
          style={styles.input}
          placeholder="Fjalëkalimi (min. 6 shkronja)"
          placeholderTextColor={ngjyrat.gri}
          autoCapitalize="none"
          autoCorrect={false}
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
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ngjyrat.sfondi },
  foto: { height: 300, overflow: "hidden", borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  fotoTekst: { position: "absolute", left: 24, right: 24, bottom: 24, gap: 6 },
  etiketa: { fontSize: 12, fontWeight: "700", letterSpacing: 1.2, color: ngjyrat.tekstiNeNaten },
  titulli: { fontFamily: serif, fontSize: 28, lineHeight: 32, color: ngjyrat.bardhe },
  forma: { padding: 24, gap: 12 },
  nentitulli: { fontSize: 15, color: ngjyrat.gri, marginBottom: 4 },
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
