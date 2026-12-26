import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { galeria, type FotoGalerie } from "../data/salloni";
import { supabase } from "./supabase";

export const BUKETA = "galeria";

// Foto e shtuar nga admini ka idDb dhe shtegu; fotot demo nga kodi nuk i kanë.
export type Foto = FotoGalerie & { idDb?: number; shtegu?: string; specialisti?: string | null };

// Kthen fotot e galerisë: ato që shton admini + fotot demo që admini nuk i ka hequr.
export function useGaleria() {
  const [teShtuara, setTeShtuara] = useState<Foto[]>([]);
  const [teHequra, setTeHequra] = useState<string[]>([]);

  const rifresko = useCallback(async () => {
    const { data } = await supabase
      .from("galeria_fotot")
      .select("id, shtegu, kategoria, pershkrimi, specialisti")
      .order("created_at", { ascending: false });
    setTeShtuara(
      (data ?? []).map((r: { id: number; shtegu: string; kategoria: FotoGalerie["kategoria"]; pershkrimi: string | null; specialisti: string | null }) => ({
        id: `db${r.id}`,
        idDb: r.id,
        shtegu: r.shtegu,
        specialisti: r.specialisti,
        kategoria: r.kategoria,
        pershkrimi: r.pershkrimi ?? "Foto e sallonit",
        foto: { uri: supabase.storage.from(BUKETA).getPublicUrl(r.shtegu).data.publicUrl },
      }))
    );

    const { data: hequra } = await supabase.from("galeria_fshehura").select("foto_id");
    setTeHequra((hequra ?? []).map((r: { foto_id: string }) => r.foto_id));
  }, []);

  useFocusEffect(
    useCallback(() => {
      rifresko();
    }, [rifresko])
  );

  const fotot: Foto[] = [...teShtuara, ...galeria.filter((f) => !teHequra.includes(f.id))];
  return { fotot, rifresko };
}