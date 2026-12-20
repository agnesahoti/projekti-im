import { salloni } from "../data/salloni";
import { supabase } from "./supabase";

export type TerminIRi = {
  sherbimi: string;
  cmimi: string;
  data: string;
  ora: string;
  specialisti: string;
};

// Ruan terminin në Supabase. user_id plotësohet nga baza (auth.uid()).
// Kthen tekstin e gabimit, ose null nëse u ruajt.
export async function ruajTerminin(t: TerminIRi): Promise<string | null> {
  const baza = {
    biznes_id: salloni.biznesId,
    biznes_emri: salloni.emri,
    sherbimi: t.sherbimi,
    cmimi: t.cmimi,
    data: t.data,
    ora: t.ora,
  };

  const { error } = await supabase.from("terminet").insert({ ...baza, specialisti: t.specialisti });
  if (!error) return null;

  // Dikush tjetër e rezervoi të njëjtën orë te e njëjta specialiste.
  if (error.code === "23505") {
    return `Ora ${t.ora} te ${t.specialisti} sapo u zu nga dikush tjetër. Zgjidh një orë tjetër.`;
  }

  // Nëse kolona "specialisti" nuk është shtuar ende në Supabase, ruaje specialisten brenda shërbimit.
  if (/specialisti/i.test(error.message)) {
    const { error: gabim2 } = await supabase
      .from("terminet")
      .insert({ ...baza, sherbimi: `${t.sherbimi} · ${t.specialisti}` });
    return gabim2 ? gabim2.message : null;
  }
  return error.message;
}
