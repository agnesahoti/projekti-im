import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import KthehuButon from "../components/KthehuButon";
import Mjegulla from "../components/Mjegulla";
import { ngjyrat } from "../constants/ngjyrat";
import { serif } from "../constants/shkronjat";
import { ofertat } from "../data/salloni";

export default function Ofertat() {
  const router = useRouter();
  const o = ofertat.kryesore;

  return (
    <View style={styles.container}>
      <SafeAreaView edges={["top"]} style={styles.krye}>
        <KthehuButon />
        <Text style={styles.titulli}>Ofertat e muajit</Text>
      </SafeAreaView>

      <ScrollView contentContainerStyle={styles.permbajtja} showsVerticalScrollIndicator={false}>
        <View style={styles.kryesore}>
          <Image source={o.foto} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition="top center" />
          <Mjegulla lartesia={190} />
          <View style={styles.ulje}>
            <Text style={styles.ulejeTekst}>{o.zbritje}</Text>
          </View>
          <View style={styles.kryesoreTekst}>
            <Text style={styles.kryesoreTitulli}>{o.titulli}</Text>
            <Text style={styles.kryesoreNen}>{o.pershkrimi}</Text>
            <Text style={styles.cmimet}>
              {o.cmimiRi} € <Text style={styles.cmimiVjeter}>{o.cmimiVjeter} €</Text>
            </Text>
          </View>
        </View>

        <Pressable
          style={styles.butoni}
          onPress={() => router.push({ pathname: "/specialisti", params: { sherbim: o.sherbimId } })}
          accessibilityRole="button"
        >
          <Text style={styles.butoniTekst}>Rezervo ofertën</Text>
        </Pressable>

        <View style={styles.teVogla}>
          {ofertat.teVogla.map((x) => (
            <Pressable
              key={x.titulli}
              style={styles.e}
              onPress={() => router.push({ pathname: "/sherbimet", params: { kategoria: x.kategoria } })}
              accessibilityRole="button"
            >
              <Image source={x.foto} style={styles.eFoto} contentFit="cover" contentPosition="top center" />
              <View style={styles.eUlje}>
                <Text style={styles.eUljeTekst}>{x.zbritje}</Text>
              </View>
              <Text style={styles.eTitulli}>{x.titulli}</Text>
              <Text style={styles.ePershkrimi}>{x.pershkrimi}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ngjyrat.sfondi },
  krye: { paddingHorizontal: 24, paddingTop: 8, gap: 12, paddingBottom: 12 },
  titulli: { fontFamily: serif, fontSize: 28, color: ngjyrat.teksti },
  permbajtja: { paddingHorizontal: 24, paddingBottom: 32, gap: 16 },
  kryesore: { height: 260, borderRadius: 28, overflow: "hidden", backgroundColor: ngjyrat.fotoBosh },
  ulje: {
    position: "absolute",
    top: 16,
    left: 16,
    height: 32,
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: ngjyrat.kryesore,
    justifyContent: "center",
  },
  ulejeTekst: { color: ngjyrat.bardhe, fontSize: 14, fontWeight: "700" },
  kryesoreTekst: { position: "absolute", left: 20, right: 20, bottom: 18, gap: 2 },
  kryesoreTitulli: { fontFamily: serif, fontSize: 26, color: ngjyrat.bardhe },
  kryesoreNen: { fontSize: 14, color: ngjyrat.tekstiNeNaten },
  cmimet: { fontSize: 20, fontWeight: "700", color: ngjyrat.bardhe, marginTop: 4 },
  cmimiVjeter: { fontSize: 14, fontWeight: "500", color: ngjyrat.tekstiNeNaten, textDecorationLine: "line-through" },
  butoni: {
    minHeight: 54,
    borderRadius: 18,
    backgroundColor: ngjyrat.kryesore,
    alignItems: "center",
    justifyContent: "center",
  },
  butoniTekst: { color: ngjyrat.bardhe, fontSize: 16, fontWeight: "700" },
  teVogla: { flexDirection: "row", gap: 12, marginTop: 4 },
  e: {
    flex: 1,
    padding: 10,
    gap: 4,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: ngjyrat.kufiri,
    backgroundColor: ngjyrat.bardhe,
  },
  eFoto: { height: 110, borderRadius: 16, backgroundColor: ngjyrat.fotoBosh },
  eUlje: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    height: 24,
    borderRadius: 12,
    backgroundColor: ngjyrat.kryesoreEZbehte,
    justifyContent: "center",
    marginTop: 4,
  },
  eUljeTekst: { fontSize: 12, fontWeight: "700", color: ngjyrat.kryesoreEErret },
  eTitulli: { fontSize: 15, fontWeight: "700", color: ngjyrat.teksti },
  ePershkrimi: { fontSize: 12, color: ngjyrat.gri },
});
