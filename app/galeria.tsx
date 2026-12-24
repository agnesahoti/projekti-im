import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import KthehuButon from "../components/KthehuButon";
import { ngjyrat } from "../constants/ngjyrat";
import { serif } from "../constants/shkronjat";
import { type FotoGalerie } from "../data/salloni";
import { BUKETA, useGaleria, type Foto } from "../lib/galeria";
import { useRoli } from "../lib/roli";
import { supabase } from "../lib/supabase";

type Kategoria = FotoGalerie["kategoria"];

const filtrat: { id: "te-gjitha" | Kategoria; emri: string }[] = [
  { id: "te-gjitha", emri: "Të gjitha" },
  { id: "thonj", emri: "Thonj" },
  { id: "floke", emri: "Flokë" },
  { id: "qerpike", emri: "Qerpikë" },
  { id: "salloni", emri: "Salloni" },
];
const kategorite = filtrat.filter((f) => f.id !== "te-gjitha") as { id: Kategoria; emri: string }[];
const lartesite = [190, 150, 200];

export default function Galeria() {
  const { eshteAdmin } = useRoli();
  const [filtri, setFiltri] = useState<(typeof filtrat)[number]["id"]>("te-gjitha");
  const { fotot, rifresko } = useGaleria();
  const [panelShto, setPanelShto] = useState(false);
  const [kategoria, setKategoria] = useState<Kategoria>("thonj");
  const [ngarkon, setNgarkon] = useState(false);

  const shtoFoto = async () => {
    const rez = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["images"], quality: 0.6, base64: true });
    if (rez.canceled) return;
    const asset = rez.assets[0];
    setNgarkon(true);
    try {
      if (!asset.base64) throw new Error("Foto nuk u lexua. Provo një foto tjetër.");
      // base64 -> bajte (metoda e sigurt për React Native)
      const binar = atob(asset.base64);
      const buf = new Uint8Array(binar.length);
      for (let i = 0; i < binar.length; i++) buf[i] = binar.charCodeAt(i);
      const lloji = asset.mimeType ?? "image/jpeg";
      const zgjerimi = lloji.split("/")[1]?.replace("jpeg", "jpg") ?? "jpg";
      const shtegu = `${kategoria}/${Date.now()}.${zgjerimi}`;

      const { error: e1 } = await supabase.storage.from(BUKETA).upload(shtegu, buf, { contentType: lloji });
      if (e1) throw e1;
      const { error: e2 } = await supabase.from("galeria_fotot").insert({ shtegu, kategoria });
      if (e2) {
        await supabase.storage.from(BUKETA).remove([shtegu]);
        throw e2;
      }
      setPanelShto(false);
      await rifresko();
    } catch (e) {
      Alert.alert("Ngarkimi dështoi", e instanceof Error ? e.message : "Provo përsëri.");
    } finally {
      setNgarkon(false);
    }
  };

  const fshiFoto = (f: Foto) => {
    Alert.alert("Hiq foton", "Foto nuk do të shfaqet më te klientët. A je i sigurt?", [
      { text: "Jo", style: "cancel" },
      {
        text: "Po, hiq",
        style: "destructive",
        onPress: async () => {
          if (f.idDb && f.shtegu) {
            // Foto e shtuar nga admini: fshihet krejtësisht.
            await supabase.storage.from(BUKETA).remove([f.shtegu]);
            await supabase.from("galeria_fotot").delete().eq("id", f.idDb);
          } else {
            // Foto demo nga kodi: fshihet nga lista.
            await supabase.from("galeria_fshehura").insert({ foto_id: f.id });
          }
          rifresko();
        },
      },
    ]);
  };

  const lista = fotot.filter((f) => filtri === "te-gjitha" || f.kategoria === filtri);
  const kolona = [lista.filter((_, i) => i % 2 === 0), lista.filter((_, i) => i % 2 === 1)];

  return (
    <View style={styles.container}>
      <SafeAreaView edges={["top"]} style={styles.krye}>
        <KthehuButon />
        <View style={styles.titulliRresht}>
          <Text style={styles.titulli}>Punët tona</Text>
          {eshteAdmin ? (
            <Pressable style={styles.shtoButon} onPress={() => setPanelShto(!panelShto)} accessibilityRole="button">
              <Ionicons name={panelShto ? "close" : "add"} size={18} color={ngjyrat.bardhe} />
              <Text style={styles.shtoTekst}>{panelShto ? "Mbyll" : "Shto foto"}</Text>
            </Pressable>
          ) : null}
        </View>
      </SafeAreaView>

      {eshteAdmin && panelShto ? (
        <View style={styles.paneli}>
          <Text style={styles.paneliTitulli}>Zgjidh kategorinë e fotos</Text>
          <View style={styles.paneliKategorite}>
            {kategorite.map((k) => (
              <Pressable
                key={k.id}
                style={[styles.pilula, kategoria === k.id && styles.pilulaAktive]}
                onPress={() => setKategoria(k.id)}
                accessibilityRole="button"
              >
                <Text style={[styles.pilulaTekst, kategoria === k.id && styles.pilulaTekstAktive]}>{k.emri}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={[styles.ngarkoButon, ngarkon && { opacity: 0.6 }]} onPress={shtoFoto} disabled={ngarkon} accessibilityRole="button">
            {ngarkon ? <ActivityIndicator color={ngjyrat.bardhe} /> : <Text style={styles.ngarkoTekst}>Zgjidh foton nga telefoni</Text>}
          </Pressable>
        </View>
      ) : null}

      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtrat}>
          {filtrat.map((f) => (
            <Pressable
              key={f.id}
              style={[styles.pilula, filtri === f.id && styles.pilulaAktive]}
              onPress={() => setFiltri(f.id)}
              accessibilityRole="button"
            >
              <Text style={[styles.pilulaTekst, filtri === f.id && styles.pilulaTekstAktive]}>{f.emri}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.rrjeta} showsVerticalScrollIndicator={false}>
        {kolona.map((k, ki) => (
          <View key={ki} style={styles.kolona}>
            {k.map((f, i) => (
              <View key={f.id}>
                <Image
                  source={f.foto}
                  style={[styles.foto, { height: lartesite[(i + ki) % lartesite.length] }]}
                  contentFit="cover"
                  contentPosition="top center"
                  accessibilityLabel={f.pershkrimi}
                />
                {eshteAdmin ? (
                  <Pressable style={styles.fshi} onPress={() => fshiFoto(f)} accessibilityLabel="Fshi foton">
                    <Ionicons name="trash-outline" size={18} color={ngjyrat.bardhe} />
                  </Pressable>
                ) : null}
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ngjyrat.sfondi },
  krye: { paddingHorizontal: 24, paddingTop: 8, gap: 12 },
  titulliRresht: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  titulli: { fontFamily: serif, fontSize: 28, color: ngjyrat.teksti },
  shtoButon: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: 22,
    backgroundColor: ngjyrat.kryesore,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  shtoTekst: { color: ngjyrat.bardhe, fontSize: 14, fontWeight: "700" },
  paneli: {
    marginHorizontal: 24,
    marginTop: 12,
    padding: 14,
    gap: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: ngjyrat.kufiri,
    backgroundColor: ngjyrat.bardhe,
  },
  paneliTitulli: { fontSize: 14, fontWeight: "700", color: ngjyrat.teksti },
  paneliKategorite: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  ngarkoButon: {
    minHeight: 48,
    borderRadius: 14,
    backgroundColor: ngjyrat.kryesore,
    alignItems: "center",
    justifyContent: "center",
  },
  ngarkoTekst: { color: ngjyrat.bardhe, fontSize: 15, fontWeight: "700" },
  filtrat: { paddingHorizontal: 24, gap: 8, paddingVertical: 14 },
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
  rrjeta: { flexDirection: "row", gap: 10, paddingHorizontal: 24, paddingBottom: 32, alignItems: "flex-start" },
  kolona: { flex: 1, gap: 10 },
  foto: { width: "100%", borderRadius: 20, backgroundColor: ngjyrat.fotoBosh },
  fshi: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(42,26,33,0.7)",
    alignItems: "center",
    justifyContent: "center",
  },
});