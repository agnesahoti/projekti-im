import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { etiketaEDates } from "../utils/data";
import { supabase } from "./supabase";

// Sa termine janë ende në pritje sot (të pa-përfunduara), për të gjithë specialistet.
// Numërohen vetëm ato që fillojnë jo më shumë se 1 orë më parë, që një termin i harruar të mos e fryjë radhën.
export function useRadha() {
  const [nePritje, setNePritje] = useState<number | null>(null);
  const aktiv = useRef(true);

  const ngarko = useCallback(async () => {
    const tani = new Date();
    const nga = new Date(tani.getTime() - 60 * 60 * 1000);
    const pjesaNga = nga.getDate() === tani.getDate()
      ? `${String(nga.getHours()).padStart(2, "0")}:${String(nga.getMinutes()).padStart(2, "0")}`
      : "00:00";
    const { data, error } = await supabase.rpc("radha_sot", {
      p_data: etiketaEDates(tani),
      p_nga: pjesaNga,
    });
    if (!aktiv.current || error || !Array.isArray(data)) return;
    setNePritje(data.reduce((s: number, r: { ne_pritje: number }) => s + r.ne_pritje, 0));
  }, []);

  useFocusEffect(
    useCallback(() => {
      ngarko();
    }, [ngarko])
  );

  useEffect(() => {
    aktiv.current = true;
    const kohe = setInterval(ngarko, 60000);
    return () => {
      aktiv.current = false;
      clearInterval(kohe);
    };
  }, [ngarko]);

  return nePritje;
}