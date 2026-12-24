import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import KthehuButon from "../components/KthehuButon";
import ShiriPoshte from "../components/ShiriPoshte";
import { ngjyrat } from "../constants/ngjyrat";
import { serif } from "../constants/shkronjat";
import { cmimiTekst, gjejSherbimin, oret, specialistet } from "../data/salloni";
import { ruajTerminin } from "../lib/rezervo";
import { supabase } from "../lib/supabase";
import { gjejDitet, muajiTekst } from "../utils/data";

const ditet = gjejDitet(4);

export default function Orari() {
  const router = useRouter();
  const { sherbim, specialist } = useLocalSearchParams<{ sherbim?: string; specialist?: string }>();
  const s = gjejSherbimin(sherbim);
  const sp = specialistet.find((x) => x.id === specialist);

  const [dita, setDita] = useState(0);
  const [ora, setOra] = useState<string | null>(null);
  const [ruan, setRuan] = useState(false);
  const [oretEZena, setOretEZena] = useState<string[]>([]);

  const ngarkoOret = useCallback(async () => {
    if (!sp) return;
    const { data, error } = await supabase.rpc("oret_e_zena", {
      p_data: ditet[dita].etiketa,
      p_specialisti: sp.emri,
    });
    if (!error && Array.isArray(data)) {
      setOretEZena(data.map((r: { ora: string }) => r.ora));
    }
  }, [dita, sp]);

  useEffect(() => {
    setOretEZena([]);
    ngarkoOret();
  }, [ngarkoOret]);

  // Ora ka kaluar? (vetëm për sot)
  const kaluar = (o: string) => {
    if (dita !== 0) return false;
    const [h, m] = o.split(":").map(Number);
    const tani = new Date();
    return h * 60 + m <= tani.getHours() * 60 + tani.getMinutes();
  };

  const rezervo = async () => {
    if (!s || !sp || !ora) return;
    setRuan(true);
    const gabim = await ruajTerminin({
      sherbimi: s.emri,
      cmimi: cmimiTekst(s.cmimi),
      data: ditet[dita].etiketa,
      ora,
      specialisti: sp.emri,
    });
    setRuan(false);
    if (gabim) {
      Alert.alert("Rezervimi dështoi", gabim);
      setOra(null);
      ngarkoOret();
    } else router.replace("/terminet");
  };

  return (
    <View style={styles.container}>
      <SafeAreaView edges={["top"]} style={styles.krye}>
        <KthehuButon />
        <Text style={styles.titulli}>Zgjidh orarin</Text>
        <Text style={styles.nen}>{muajiTekst()}</Text>
      </SafeAreaView>

      <ScrollView contentContainerStyle={styles.permbajtja} showsVerticalScrollIndicator={false}>
        <View style={styles.ditet}>
          {ditet.map((d, i) => (
            <Pressable
              key={d.etiketa}
              style={[styles.dita, dita === i && styles.ditaAktive]}
              onPress={() => {
                setDita(i);
                setOra(null);
              }}
              accessibilityRole="button"
            >
              <Text style={[styles.ditaEmri, dita === i && styles.ditaTekstAktive]}>{d.emriDites}</Text>
              <Text style={[styles.ditaNumri, dita === i && styles.ditaTekstAktive]}>{d.numri}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.oret}>
          {oret.map((o) => {
            const zene = oretEZena.includes(o) || kaluar(o);
            const ze = ora === o;
            return (
              <Pressable
                key={o}
                disabled={zene}
                style={[styles.ora, ze && styles.oraAktive, zene && styles.oraZene]}
                onPress={() => setOra(o)}
                accessibilityRole="button"
                accessibilityState={{ disabled: zene, selected: ze }}
              >
                <Text style={[styles.oraTekst, ze && styles.ditaTekstAktive, zene && styles.oraTekstZene]}>{o}</Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.pagesa}>
          <Ionicons name="cash-outline" size={20} color={ngjyrat.kryesoreEErret} />
          <Text style={styles.pagesaTekst}>Pagesa bëhet vetëm cash në sallon.</Text>
        </View>
      </ScrollView>

      <ShiriPoshte
        permbledhja={
          s && sp && ora
            ? `${s.emri} · ${sp.emri} · ${ditet[dita].etiketa} · ${ora}`
            : "Zgjidh një orë për të rezervuar"
        }
        butoni="Rezervo terminin"
        ngarkon={ruan}
        onPress={rezervo}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ngjyrat.sfondi },
  krye: { paddingHorizontal: 24, paddingTop: 8, gap: 12, paddingBottom: 12 },
  titulli: { fontFamily: serif, fontSize: 28, color: ngjyrat.teksti },
  nen: { fontSize: 14, color: ngjyrat.gri, marginTop: -6 },
  permbajtja: { paddingHorizontal: 24, paddingBottom: 16, gap: 20 },
  ditet: { flexDirection: "row", gap: 10 },
  dita: {
    flex: 1,
    minHeight: 72,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: ngjyrat.kufiri,
    backgroundColor: ngjyrat.bardhe,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  ditaAktive: { backgroundColor: ngjyrat.kryesore, borderColor: ngjyrat.kryesore },
  ditaEmri: { fontSize: 13, fontWeight: "600", color: ngjyrat.gri },
  ditaNumri: { fontSize: 20, fontWeight: "700", color: ngjyrat.teksti },
  ditaTekstAktive: { color: ngjyrat.bardhe },
  oret: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  ora: {
    width: "30%",
    flexGrow: 1,
    minHeight: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: ngjyrat.kufiri,
    backgroundColor: ngjyrat.bardhe,
    alignItems: "center",
    justifyContent: "center",
  },
  oraAktive: { backgroundColor: ngjyrat.kryesore, borderColor: ngjyrat.kryesore },
  oraZene: { backgroundColor: ngjyrat.joAktiv, borderColor: ngjyrat.joAktiv },
  oraTekst: { fontSize: 15, fontWeight: "700", color: ngjyrat.teksti },
  pagesa: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 14,
    borderRadius: 16,
    backgroundColor: ngjyrat.kryesoreEZbehte,
  },
  pagesaTekst: { flex: 1, fontSize: 14, fontWeight: "600", color: ngjyrat.kryesoreEErret },
  oraTekstZene: { color: ngjyrat.gri, textDecorationLine: "line-through" },
});