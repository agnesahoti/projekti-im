import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export type Roli = "klient" | "admin";

// Lexon rolin e përdoruesit të hyrë nga tabela "profilet".
// Kontrolli i vërtetë bëhet në Supabase (RLS); këtu vetëm tregohet ose fshihet ekrani.
export function useRoli() {
  const [roli, setRoli] = useState<Roli>("klient");
  const [specialisti, setSpecialisti] = useState<string | null>(null);
  const [ngarkon, setNgarkon] = useState(true);

  useEffect(() => {
    let aktiv = true;
    (async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) {
        if (aktiv) setNgarkon(false);
        return;
      }
      const { data } = await supabase
        .from("profilet")
        .select("roli, specialisti")
        .eq("user_id", u.user.id)
        .maybeSingle();
      if (aktiv) {
        setRoli(data?.roli === "admin" ? "admin" : "klient");
        setSpecialisti(data?.specialisti ?? null);
        setNgarkon(false);
      }
    })();
    return () => {
      aktiv = false;
    };
  }, []);

  return { roli, specialisti, ngarkon, eshteAdmin: roli === "admin" };
}