import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import KthehuButon from "../components/KthehuButon";
import ShiriPoshte from "../components/ShiriPoshte";
import { ngjyrat } from "../constants/ngjyrat";
import { serif } from "../constants/shkronjat";
import { cmimiPer, cmimiTekst, gjejSherbimin, oret, specialistet } from "../data/salloni";
import { ruajTerminin } from "../lib/rezervo";
import { supabase } from "../lib/supabase";
import { emriIMuajit, etiketaEDates } from "../utils/data";

const JAVA = ["Hën", "Mar", "Mër", "Enj", "Pre", "Sht", "Die"];
const DITE_PARA = 60; // sa ditë përpara mund të rezervohet

const fillimiIDites = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const tani0 = fillimiIDites(new Date());
const maksimumi = new Date(tani0.getTime() + DITE_PARA * 24 * 3600 * 1000);
const njejta = (a: Date, b: Date) => a.getTime() === b.getTime();

export default function Orari() {
  const router = useRouter();
  const { sherbim, specialist } = useLocalSearchParams<{ sherbim?: string; specialist?: string }>();
  const s = gjejSherbimin(sherbim);
  const sp = specialistet.find((x) => x.id === specialist);

  const [dita, setDita] = useState<Date>(tani0);
  const [muaji, setMuaji] = useState<Date>(new Date(tani0.getFullYear(), tani0.getMonth(), 1));
  const [ora, setOra] = useState<string | null>(null);
  const [ruan, setRuan] = useState(false);
  const [oretEZena, setOretEZena] = useState<string[]>([]);

  const ngarkoOret = useCallback(async () => {
    if (!sp) return;
    const { data, error } = await supabase.rpc("oret_e_zena", {
      p_data: etiketaEDates(dita),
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
    if (!njejta(dita, tani0)) return false;
    const [h, m] = o.split(":").map(Number);
    const tani = new Date();
    return h * 60 + m <= tani.getHours() * 60 + tani.getMinutes();
  };

  const rezervo = async () => {
    if (!s || !sp || !ora) return;
    setRuan(true);
    const gabim = await ruajTerminin({
      sherbimi: s.emri,
      cmimi: cmimiTekst(cmimiPer(s, sp.id)),
      data: etiketaEDates(dita),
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

  const dita1 = muaji.getDay();
  const zhvendosja = (dita1 + 6) % 7; // java fillon të hënën
  const ditetNeMuaj = new Date(muaji.getFullYear(), muaji.getMonth() + 1, 0).getDate();
  const qelizat: (Date | null)[] = [
    ...Array.from({ length: zhvendosja }, () => null),
    ...Array.from({ length: ditetNeMuaj }, (_, i) => new Date(muaji.getFullYear(), muaji.getMonth(), i + 1)),
  ];
  const kaPara = muaji.getTime() > new Date(tani0.getFullYear(), tani0.getMonth(), 1).getTime();
  const kaMbrapa = new Date(muaji.getFullYear(), muaji.getMonth() + 1, 1).getTime() <= maksimumi.getTime();

  return (
    <View style={styles.container}>
      <SafeAreaView edges={["top"]} style={styles.krye}>
        <KthehuButon />
        <Text style={styles.titulli}>Zgjidh orarin</Text>
        <Text style={styles.nen}>Zgjidh datën dhe orën</Text>
      </SafeAreaView>

      <ScrollView contentContainerStyle={styles.permbajtja} showsVerticalScrollIndicator={false}>
        <View style={styles.kalendari}>
          <View style={styles.muajiRresht}>
            <Pressable
              style={[styles.shigjeta, !kaPara && styles.shigjetaJoAktive]}
              disabled={!kaPara}
              onPress={() => setMuaji(new Date(muaji.getFullYear(), muaji.getMonth() - 1, 1))}
              accessibilityLabel="Muaji i kaluar"
            >
              <Ionicons name="chevron-back" size={20} color={ngjyrat.teksti} />
            </Pressable>
            <Text style={styles.muajiEmri}>{emriIMuajit(muaji)}</Text>
            <Pressable
              style={[styles.shigjeta, !kaMbrapa && styles.shigjetaJoAktive]}
              disabled={!kaMbrapa}
              onPress={() => setMuaji(new Date(muaji.getFullYear(), muaji.getMonth() + 1, 1))}
              accessibilityLabel="Muaji tjetër"
            >
              <Ionicons name="chevron-forward" size={20} color={ngjyrat.teksti} />
            </Pressable>
          </View>

          <View style={styles.javaRresht}>
            {JAVA.map((j) => (
              <Text key={j} style={styles.javaDita}>
                {j}
              </Text>
            ))}
          </View>

          <View style={styles.rrjeta}>
            {qelizat.map((d, i) => {
              if (!d) return <View key={`b${i}`} style={styles.qeliza} />;
              const mbyllur = d.getTime() < tani0.getTime() || d.getTime() > maksimumi.getTime();
              const ze = njejta(d, dita);
              return (
                <Pressable
                  key={d.getTime()}
                  style={styles.qeliza}
                  disabled={mbyllur}
                  onPress={() => {
                    setDita(d);
                    setOra(null);
                  }}
                  accessibilityRole="button"
                  accessibilityState={{ disabled: mbyllur, selected: ze }}
                >
                  <View style={[styles.numri, ze && styles.numriAktiv]}>
                    <Text style={[styles.numriTekst, mbyllur && styles.numriMbyllur, ze && styles.ditaTekstAktive]}>
                      {d.getDate()}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>

        <Text style={styles.orariTitulli}>{etiketaEDates(dita)}</Text>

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
            ? `${s.emri} · ${sp.emri} · ${etiketaEDates(dita)} · ${ora}`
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
  kalendari: {
    padding: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: ngjyrat.kufiri,
    backgroundColor: ngjyrat.bardhe,
    gap: 8,
  },
  muajiRresht: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  muajiEmri: { fontFamily: serif, fontSize: 20, color: ngjyrat.teksti },
  shigjeta: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: ngjyrat.kufiri,
    alignItems: "center",
    justifyContent: "center",
  },
  shigjetaJoAktive: { opacity: 0.35 },
  javaRresht: { flexDirection: "row" },
  javaDita: { width: "14.285%", textAlign: "center", fontSize: 12, fontWeight: "700", color: ngjyrat.gri },
  rrjeta: { flexDirection: "row", flexWrap: "wrap" },
  qeliza: { width: "14.285%", height: 44, alignItems: "center", justifyContent: "center" },
  numri: { width: 38, height: 38, borderRadius: 19, alignItems: "center", justifyContent: "center" },
  numriAktiv: { backgroundColor: ngjyrat.kryesore },
  numriTekst: { fontSize: 15, fontWeight: "600", color: ngjyrat.teksti },
  numriMbyllur: { color: ngjyrat.kufiriIErret },
  ditaTekstAktive: { color: ngjyrat.bardhe },
  orariTitulli: { fontFamily: serif, fontSize: 20, color: ngjyrat.teksti },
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