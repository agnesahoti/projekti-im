import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ngjyrat } from "../../constants/ngjyrat";
import { serif } from "../../constants/shkronjat";
import { salloni } from "../../data/salloni";
import { useRoli } from "../../lib/roli";
import { supabase } from "../../lib/supabase";
import { dataETerminit, etiketaEDates, muajt } from "../../utils/data";

type Termin = {
  id: number;
  user_id: string;
  sherbimi: string;
  cmimi: string | null;
  data: string;
  ora: string;
  specialisti?: string | null;
  statusi?: string | null;
};

type Muaji = { celesi: string; emri: string; termine: number; kliente: number; euro: number };

// "14 €" -> 14
const euro = (c: string | null) => parseFloat((c ?? "").replace(",", ".").replace(/[^0-9.]/g, "")) || 0;

function sipasMuajve(terminet: Termin[]): Muaji[] {
  const grupet = new Map<string, { d: Date; klientet: Set<string>; termine: number; euro: number }>();
  for (const t of terminet) {
    const d = dataETerminit(t.data, t.ora);
    if (!d) continue;
    const celesi = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const g = grupet.get(celesi) ?? { d, klientet: new Set<string>(), termine: 0, euro: 0 };
    g.klientet.add(t.user_id);
    g.termine += 1;
    g.euro += euro(t.cmimi);
    grupet.set(celesi, g);
  }
  return [...grupet.entries()]
    .sort((a, b) => (a[0] < b[0] ? 1 : -1))
    .map(([celesi, g]) => ({
      celesi,
      emri: `${muajt[g.d.getMonth()].charAt(0).toUpperCase()}${muajt[g.d.getMonth()].slice(1)} ${g.d.getFullYear()}`,
      termine: g.termine,
      kliente: g.klientet.size,
      euro: g.euro,
    }));
}

export default function Pronari() {
  const { eshteAdmin, ngarkon } = useRoli();
  const [terminet, setTerminet] = useState<Termin[]>([]);
  const [emailet, setEmailet] = useState<Record<string, string>>({});
  const [gabim, setGabim] = useState<string | null>(null);
  const [njoftimi, setNjoftimi] = useState<string | null>(null);
  const [spec, setSpec] = useState<string | null>(null);

  const ngarko = useCallback(async () => {
    // RLS: vetëm adminët i marrin terminet e të gjithëve.
    const { data, error } = await supabase
      .from("terminet")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) {
      setGabim(error.message);
      return;
    }
    setGabim(null);
    setTerminet((data ?? []) as Termin[]);

    const { data: u } = await supabase.auth.getUser();
    if (u.user) {
      const { data: im } = await supabase.from("profilet").select("specialisti").eq("user_id", u.user.id).maybeSingle();
      setSpec(im?.specialisti ?? null);
    }

    const { data: profilet } = await supabase.from("profilet").select("user_id, email");
    const hartë: Record<string, string> = {};
    (profilet ?? []).forEach((p: { user_id: string; email: string | null }) => {
      hartë[p.user_id] = p.email ?? "";
    });
    setEmailet(hartë);
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (eshteAdmin) ngarko();
    }, [eshteAdmin, ngarko])
  );

  // Kur klienti bën një termin, admini e merr menjëherë (Supabase Realtime).
  useEffect(() => {
    if (!eshteAdmin) return;
    const kanali = supabase
      .channel("terminet-live")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "terminet" }, (ngjarja) => {
        const t = ngjarja.new as Termin;
        setNjoftimi(`Termin i ri: ${t.sherbimi} · ${t.data} ${t.ora}`);
        ngarko();
      })
      .on("postgres_changes", { event: "DELETE", schema: "public", table: "terminet" }, () => {
        ngarko();
      })
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "terminet" }, () => {
        ngarko();
      })
      .subscribe();
    return () => {
      supabase.removeChannel(kanali);
    };
  }, [eshteAdmin, ngarko]);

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

  const perfundoi = async (id: number) => {
    const { error } = await supabase.from("terminet").update({ statusi: "perfunduar" }).eq("id", id);
    if (error) setGabim(error.message);
    ngarko();
  };

  // Radha e sotme: termine të pa-përfunduara sot, për çdo specialiste, sipas orës.
  const sot = etiketaEDates(new Date());
  const radhaSot = terminet
    .filter((t) => t.data === sot && t.statusi !== "perfunduar")
    .sort((a, b) => a.ora.localeCompare(b.ora));
  const sipasSpecialistes = new Map<string, Termin[]>();
  radhaSot.forEach((t) => {
    const em = t.specialisti ?? "Pa specialiste";
    sipasSpecialistes.set(em, [...(sipasSpecialistes.get(em) ?? []), t]);
  });

  if (ngarkon) return <SafeAreaView style={styles.container} />;

  if (!eshteAdmin) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.bosh}>
          <Ionicons name="lock-closed-outline" size={44} color={ngjyrat.gri} />
          <Text style={styles.boshTitulli}>Nuk ke qasje</Text>
          <Text style={styles.boshTekst}>Kjo faqe është vetëm për pronarët e sallonit.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.krye}>
        <Text style={styles.nentitulli}>{spec ? `Terminet e ${spec}` : "Pamja e pronarit"}</Text>
        <Text style={styles.titulli}>{salloni.emri}</Text>
      </View>

      <View style={styles.statistika}>
        <View style={styles.stat}>
          <Text style={styles.statNumri}>{terminet.length}</Text>
          <Text style={styles.statEtiketa}>Termine gjithsej</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statNumri}>{new Set(terminet.map((t) => t.user_id)).size}</Text>
          <Text style={styles.statEtiketa}>Klientë</Text>
        </View>
      </View>

      {njoftimi ? (
        <Pressable style={styles.njoftimi} onPress={() => setNjoftimi(null)} accessibilityRole="button">
          <Ionicons name="notifications" size={18} color={ngjyrat.bardhe} />
          <Text style={styles.njoftimiTekst}>{njoftimi}</Text>
          <Ionicons name="close" size={18} color={ngjyrat.bardhe} />
        </Pressable>
      ) : null}

      {gabim ? <Text style={styles.gabim}>Gabim: {gabim}</Text> : null}

      <FlatList
        data={terminet}
        keyExtractor={(t) => String(t.id)}
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.muajt}>
            <Text style={styles.muajtTitulli}>Radha e sotme</Text>
            {radhaSot.length === 0 ? (
              <Text style={styles.meta}>Nuk ka termine në pritje sot.</Text>
            ) : (
              [...sipasSpecialistes.entries()].map(([em, lista]) => (
                <View key={em} style={styles.muajiRresht}>
                  <Text style={styles.muajiEmri}>{em}</Text>
                  <Text style={styles.muajiTekst}>
                    {lista.length} në pritje · i radhës {lista[0].ora}
                  </Text>
                </View>
              ))
            )}
            <Text style={[styles.muajtTitulli, { marginTop: 8 }]}>Sipas muajve</Text>
            {sipasMuajve(terminet).length === 0 ? (
              <Text style={styles.meta}>Nuk ka ende të dhëna.</Text>
            ) : (
              sipasMuajve(terminet).map((m) => (
                <View key={m.celesi} style={styles.muajiRresht}>
                  <Text style={styles.muajiEmri}>{m.emri}</Text>
                  <Text style={styles.muajiTekst}>
                    {m.kliente} klientë · {m.termine} termine
                  </Text>
                  <Text style={styles.muajiEuro}>{m.euro} €</Text>
                </View>
              ))
            )}
            <Text style={styles.muajtShenim}>
              Të ardhurat janë shuma e çmimeve të termineve (pagesa bëhet cash në sallon).
            </Text>
            <Text style={[styles.muajtTitulli, { marginTop: 8 }]}>Të gjitha terminet</Text>
          </View>
        }
        ListEmptyComponent={<Text style={styles.boshTekst}>Nuk ka ende asnjë termin.</Text>}
        renderItem={({ item }) => (
          <View style={styles.karta}>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={styles.sherbimi}>{item.sherbimi}</Text>
              <Text style={styles.meta}>
                {item.data} · {item.ora}
                {item.specialisti ? ` · ${item.specialisti}` : ""}
              </Text>
              <Text style={styles.meta}>
                {emailet[item.user_id] || "Klient"}
                {item.cmimi ? ` · ${item.cmimi}` : ""}
              </Text>
            </View>
            {item.statusi === "perfunduar" ? (
              <Ionicons name="checkmark-done" size={22} color={ngjyrat.gri} accessibilityLabel="Përfundoi" />
            ) : (
              <Pressable style={styles.perfundo} onPress={() => perfundoi(item.id)} accessibilityLabel="Shëno si përfunduar">
                <Ionicons name="checkmark-circle-outline" size={26} color={ngjyrat.kryesoreEErret} />
              </Pressable>
            )}
            <Pressable style={styles.fshi} onPress={() => anulo(item.id)} accessibilityLabel="Anulo terminin">
              <Ionicons name="trash-outline" size={20} color={ngjyrat.gabim} />
            </Pressable>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ngjyrat.sfondi, paddingHorizontal: 24 },
  krye: { gap: 2, marginTop: 12, marginBottom: 16 },
  nentitulli: { fontSize: 13, fontWeight: "600", color: ngjyrat.gri },
  titulli: { fontFamily: serif, fontSize: 28, color: ngjyrat.teksti },
  statistika: { flexDirection: "row", gap: 12, marginBottom: 16 },
  stat: {
    flex: 1,
    padding: 16,
    borderRadius: 20,
    backgroundColor: ngjyrat.naten,
    gap: 2,
  },
  statNumri: { fontFamily: serif, fontSize: 30, color: ngjyrat.bardhe },
  statEtiketa: { fontSize: 12, fontWeight: "700", letterSpacing: 0.8, color: ngjyrat.tekstiNeNaten },
  gabim: { color: ngjyrat.gabim, marginBottom: 8 },
  njoftimi: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    minHeight: 48,
    paddingHorizontal: 14,
    marginBottom: 12,
    borderRadius: 16,
    backgroundColor: ngjyrat.kryesore,
  },
  njoftimiTekst: { flex: 1, fontSize: 14, fontWeight: "700", color: ngjyrat.bardhe },
  muajt: {
    gap: 8,
    padding: 16,
    marginBottom: 4,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: ngjyrat.kufiri,
    backgroundColor: ngjyrat.bardhe,
  },
  muajtTitulli: { fontFamily: serif, fontSize: 20, color: ngjyrat.teksti },
  muajiRresht: { flexDirection: "row", alignItems: "center", gap: 8, minHeight: 36 },
  muajiEmri: { width: 96, fontSize: 14, fontWeight: "700", color: ngjyrat.teksti },
  muajiTekst: { flex: 1, fontSize: 13, color: ngjyrat.gri },
  muajiEuro: { fontSize: 15, fontWeight: "700", color: ngjyrat.kryesoreEErret },
  muajtShenim: { fontSize: 12, color: ngjyrat.gri },
  lista: { gap: 10, paddingBottom: 24 },
  karta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: ngjyrat.kufiri,
    backgroundColor: ngjyrat.bardhe,
  },
  sherbimi: { fontSize: 16, fontWeight: "700", color: ngjyrat.teksti },
  meta: { fontSize: 13, color: ngjyrat.gri },
  perfundo: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  fshi: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  bosh: { flex: 1, alignItems: "center", justifyContent: "center", gap: 8 },
  boshTitulli: { fontSize: 18, fontWeight: "700", color: ngjyrat.teksti },
  boshTekst: { fontSize: 14, color: ngjyrat.gri, textAlign: "center" },
});