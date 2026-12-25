import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Linking, Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Mjegulla from "../../components/Mjegulla";
import { ngjyrat } from "../../constants/ngjyrat";
import { serif } from "../../constants/shkronjat";
import { fotot } from "../../data/fotot";
import { kategorite, salloni } from "../../data/salloni";
import { useGaleria } from "../../lib/galeria";
import { useRadha } from "../../lib/radha";

// "Hapur tani" ose "Mbyllur", sipas orarit në data/salloni.ts (p.sh. "09:00 – 19:00").
function statusiISotem(nePritje: number | null): string {
  const [hap, mbyll] = salloni.orari.split(/\s*[–-]\s*/);
  const minuta = (t: string) => {
    const [h, m] = t.split(":").map(Number);
    return h * 60 + m;
  };
  const tani = new Date();
  const ora = tani.getHours() * 60 + tani.getMinutes();
  if (ora >= minuta(hap) && ora < minuta(mbyll)) {
    if (nePritje === null) return `Hapur tani · deri në ${mbyll}`;
    return nePritje === 0 ? "Hapur tani · pa radhë" : `Hapur tani · ${nePritje} në pritje`;
  }
  return `Mbyllur · hapet ${ora < minuta(hap) ? "sot" : "nesër"} në ${hap}`;
}

export default function Kryefaqja() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const lart = Math.max(insets.top, StatusBar.currentHeight ?? 0);
  const { fotot: punet } = useGaleria();
  const nePritje = useRadha();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.permbajtja}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.hero}>
        <Image source={fotot.thonjNgjyra} style={StyleSheet.absoluteFill} contentFit="cover" />
        <Mjegulla lartesia={250} />

        <View style={[styles.heroLart, { top: lart + 8 }]}>
          <View style={styles.radha}>
            <Text style={styles.radhaTekst}>
              {statusiISotem(nePritje)}
            </Text>
          </View>
          <Pressable style={styles.zilja} accessibilityRole="button" accessibilityLabel="Njoftimet">
            <Ionicons name="notifications-outline" size={22} color={ngjyrat.teksti} />
          </Pressable>
        </View>

        <View style={styles.heroPoshte}>
          <Text style={styles.etiketa}>{salloni.emri.toUpperCase()}</Text>
          <Text style={styles.titulli}>Thonj, flokë dhe qerpikë të përsosur</Text>
          <Pressable
            style={styles.butoni}
            onPress={() => router.push("/specialisti")}
            accessibilityRole="button"
          >
            <Text style={styles.butoniTekst}>Rezervo tani</Text>
          </Pressable>
        </View>
      </View>

      <Text style={[styles.seksioni, styles.anash]}>Shërbimet</Text>
      <View style={[styles.pllakat, styles.anash]}>
        {kategorite.map((k) => (
          <Pressable
            key={k.id}
            style={styles.pllaka}
            onPress={() => router.push({ pathname: "/specialisti", params: { kategoria: k.id } })}
            accessibilityRole="button"
            accessibilityLabel={k.emri}
          >
            <Image source={k.foto} style={styles.pllakaFoto} contentFit="cover" contentPosition="top center" />
            <Text style={styles.pllakaEmri}>{k.emri}</Text>
          </Pressable>
        ))}
      </View>

      <View style={[styles.seksioniRresht, styles.anash]}>
        <Text style={styles.seksioni}>Punët tona</Text>
        <Pressable
          style={styles.lidhja}
          onPress={() => router.push("/galeria")}
          accessibilityRole="button"
        >
          <Text style={styles.lidhjaTekst}>Shih të gjitha</Text>
        </Pressable>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.fotoRresht}
      >
        {punet.slice(0, 6).map((f) => (
          <Pressable
            key={f.id}
            onPress={() => router.push("/galeria")}
            accessibilityRole="imagebutton"
            accessibilityLabel={f.pershkrimi}
          >
            <Image source={f.foto} style={styles.fotoPune} contentFit="cover" contentPosition="top center" />
          </Pressable>
        ))}
      </ScrollView>

      <Pressable
        style={[styles.oferta, styles.anash]}
        onPress={() => Linking.openURL(salloni.harta)}
        accessibilityRole="link"
      >
        <View style={styles.ofertaIkona}>
          <Ionicons name="location-outline" size={22} color={ngjyrat.kryesoreEErret} />
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={styles.ofertaTitulli}>Ku gjendemi</Text>
          <Text style={styles.ofertaTekst}>
            {salloni.adresa}, {salloni.vendi}
          </Text>
          <Text style={styles.ofertaTekst}>Çdo ditë {salloni.orari}</Text>
        </View>
        <Ionicons name="navigate-outline" size={20} color={ngjyrat.kryesoreEErret} />
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ngjyrat.sfondi },
  permbajtja: { paddingBottom: 32 },
  anash: { marginHorizontal: 24 },
  hero: {
    height: 340,
    overflow: "hidden",
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    backgroundColor: ngjyrat.fotoBosh,
  },
  heroLart: {
    position: "absolute",
    left: 24,
    right: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  radha: {
    height: 32,
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: ngjyrat.bardhe,
    justifyContent: "center",
  },
  radhaTekst: { fontSize: 12, fontWeight: "700", color: ngjyrat.kryesoreEErret },
  zilja: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: ngjyrat.bardhe,
    alignItems: "center",
    justifyContent: "center",
  },
  heroPoshte: { position: "absolute", left: 24, right: 24, bottom: 24, gap: 6 },
  etiketa: { fontSize: 12, fontWeight: "700", letterSpacing: 1.2, color: ngjyrat.tekstiNeNaten },
  titulli: {
    fontFamily: serif,
    fontSize: 32,
    lineHeight: 36,
    color: ngjyrat.bardhe,
    marginBottom: 8,
  },
  butoni: {
    minHeight: 52,
    borderRadius: 16,
    backgroundColor: ngjyrat.kryesore,
    alignItems: "center",
    justifyContent: "center",
  },
  butoniTekst: { color: ngjyrat.bardhe, fontSize: 16, fontWeight: "700" },
  seksioni: { fontFamily: serif, fontSize: 22, lineHeight: 28, color: ngjyrat.teksti },
  seksioniRresht: {
    marginTop: 24,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  lidhja: { minHeight: 44, justifyContent: "center" },
  lidhjaTekst: { fontSize: 14, fontWeight: "700", color: ngjyrat.kryesoreEErret },
  pllakat: { marginTop: 12, flexDirection: "row", justifyContent: "space-between" },
  pllaka: { width: 102, alignItems: "center", gap: 8 },
  pllakaFoto: { width: 102, height: 102, borderRadius: 24, backgroundColor: ngjyrat.fotoBosh },
  pllakaEmri: { fontSize: 14, fontWeight: "700", color: ngjyrat.teksti, textAlign: "center" },
  fotoRresht: { paddingHorizontal: 24, gap: 12 },
  fotoPune: { width: 130, height: 150, borderRadius: 20, backgroundColor: ngjyrat.fotoBosh },
  oferta: {
    marginTop: 24,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 14,
    backgroundColor: ngjyrat.bardhe,
    borderWidth: 1,
    borderColor: ngjyrat.kufiri,
    borderRadius: 20,
  },
  ofertaIkona: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: ngjyrat.kryesoreEZbehte,
    alignItems: "center",
    justifyContent: "center",
  },
  ofertaTitulli: { fontSize: 16, fontWeight: "700", color: ngjyrat.teksti },
  ofertaTekst: { fontSize: 13, color: ngjyrat.gri },
});