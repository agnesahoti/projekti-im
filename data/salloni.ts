import type { ImageSource } from "expo-image";
import { fotot } from "./fotot";

// Çmimet e thonjve dhe qerpikëve janë të vërteta. Ndryshoji këtu dhe aplikacioni përditësohet kudo.

export const salloni = {
  emri: "Salon Bukurie",
  orari: "09:00 – 19:00",
  vendi: "Skenderaj",
  adresa: "Rruga 18 Qershori, përballë Gjykatës",
  // Lidhja e saktë nga Google Maps (Share → Copy link).
  harta: "https://maps.app.goo.gl/p6GpNunp58FsJC7g6",
  biznesId: 3, // id e sallonit në tabelën bizneset të Supabase
};

// Demo e radhës live (më vonë vjen nga serveri).
export const radhaTani = { persona: 2, minuta: 24 };

export type KategoriaId = "thonj" | "floke" | "qerpike";

export type Kategoria = {
  id: KategoriaId;
  emri: string;
  pershkrimi: string;
  foto: ImageSource;
};

export const kategorite: Kategoria[] = [
  { id: "thonj", emri: "Thonj", pershkrimi: "Manikyr, pedikyr, gel", foto: fotot.thonjKafe },
  { id: "floke", emri: "Prerje flokësh", pershkrimi: "Prerje dhe fenirim", foto: fotot.flokeGjata },
  { id: "qerpike", emri: "Qerpikë", pershkrimi: "Qerpikë, lifting, vetulla", foto: fotot.qerpikaSy },
];

export type SpecialistId = "erta" | "alisa" | "shpresa";

export type Sherbim = {
  id: string;
  kategoria: KategoriaId;
  emri: string;
  minuta?: number; // vetëm kur dihet kohëzgjatja e vërtetë
  // Çmimi në euro për secilën specialiste që e ofron shërbimin.
  cmimet: Partial<Record<SpecialistId, number>>;
  foto: ImageSource;
};

// Çmimet e thonjve dhe të qerpikëve janë nga çmimoret e vërteta të Ertës, Alisës dhe Shpresës.
export const sherbimet: Sherbim[] = [
  // Thonj · Pedikyr
  { id: "pedikyr-llak-gell", kategoria: "thonj", emri: "Pedikyr · Thonj me llak gell", cmimet: { alisa: 7 }, foto: fotot.sallPedikyr },
  { id: "pedikyr-gell", kategoria: "thonj", emri: "Pedikyr · Thonj me gell", cmimet: { erta: 8, alisa: 10 }, foto: fotot.sallPedikyr },
  { id: "pedikyr-gell-ngjyre", kategoria: "thonj", emri: "Pedikyr · Thonj me gell + ngjyrë", cmimet: { erta: 10, alisa: 12 }, foto: fotot.sallPedikyr },
  { id: "pedikyr-french", kategoria: "thonj", emri: "Pedikyr · French", cmimet: { erta: 12, alisa: 13 }, foto: fotot.thonjKafe },
  { id: "pedikyr-ombre", kategoria: "thonj", emri: "Pedikyr · Ombre", cmimet: { alisa: 12 }, foto: fotot.thonjNgjyra },
  { id: "pedikyr-chrome", kategoria: "thonj", emri: "Pedikyr · Chrome", cmimet: { erta: 12, alisa: 12 }, foto: fotot.thonjBordo },
  // Thonj · Manikyr
  { id: "manikyr-gell", kategoria: "thonj", emri: "Manikyr · Thonj me gell", cmimet: { erta: 10, alisa: 10 }, foto: fotot.thonjBleta },
  { id: "manikyr-mbjellje", kategoria: "thonj", emri: "Manikyr · Mbjellja e thonjve", cmimet: { erta: 12, alisa: 12 }, foto: fotot.thonjGure },
  { id: "manikyr-mbjellje-ngjyre", kategoria: "thonj", emri: "Manikyr · Mbjellja e thonjve + ngjyrë", cmimet: { alisa: 14 }, foto: fotot.thonjGure },
  { id: "manikyr-french", kategoria: "thonj", emri: "Manikyr · French", cmimet: { erta: 15, alisa: 15 }, foto: fotot.thonjKafe },
  { id: "manikyr-ombre", kategoria: "thonj", emri: "Manikyr · Ombre", cmimet: { erta: 15, alisa: 15 }, foto: fotot.thonjNgjyra },
  { id: "manikyr-chrome", kategoria: "thonj", emri: "Manikyr · Chrome", cmimet: { erta: 14, alisa: 14 }, foto: fotot.thonjBordo },
  // Thonj · Heqje
  { id: "heqje-puna-ime", kategoria: "thonj", emri: "Heqja e thonjve (puna ime)", cmimet: { alisa: 3 }, foto: fotot.thonjDantella },
  { id: "heqje", kategoria: "thonj", emri: "Heqja e thonjve", cmimet: { erta: 5, alisa: 5 }, foto: fotot.thonjDantella },
  { id: "heqje-acrylic", kategoria: "thonj", emri: "Heqja e thonjve (acrylic)", cmimet: { erta: 7, alisa: 7 }, foto: fotot.thonjDantella },
  // Prerje flokësh (Shpresa)
  { id: "prerje-fenirim", kategoria: "floke", emri: "Prerje & fenirim profesional", cmimet: { shpresa: 10 }, foto: fotot.flokeBob },
  // Qerpikë dhe vetulla (Shpresa)
  { id: "qerpike-classic", kategoria: "qerpike", emri: "Classic eyelashes", cmimet: { shpresa: 25 }, foto: fotot.qerpikaSy },
  { id: "qerpike-mix", kategoria: "qerpike", emri: "Mix eyelashes", cmimet: { shpresa: 30 }, foto: fotot.qerpikaSy },
  { id: "qerpike-volume", kategoria: "qerpike", emri: "Volume eyelashes", cmimet: { shpresa: 35 }, foto: fotot.qerpikaSy },
  { id: "eyelash-lifting", kategoria: "qerpike", emri: "Eyelash lifting", cmimet: { shpresa: 15 }, foto: fotot.qerpikaSy },
  { id: "brow-lamination", kategoria: "qerpike", emri: "Brow lamination", cmimet: { shpresa: 15 }, foto: fotot.qerpikaVetulla },
  { id: "formimi-vetullave", kategoria: "qerpike", emri: "Formimi i vetullave", cmimet: { shpresa: 5 }, foto: fotot.qerpikaVetulla },
];

export function gjejSherbimin(id: string | undefined): Sherbim | undefined {
  return sherbimet.find((s) => s.id === id);
}

export function cmimiTekst(cmimi: number): string {
  return `${cmimi} €`;
}

export function kohaTekst(minuta: number): string {
  return `${minuta} min`;
}

// Çmimi i shërbimit te një specialiste e caktuar.
export function cmimiPer(s: Sherbim, specialistId: string): number {
  const c = s.cmimet[specialistId as SpecialistId];
  return c ?? Math.min(...Object.values(s.cmimet));
}

// Çmimi që shfaqet para se klienti të zgjedhë specialisten: "10 €" ose "8 – 10 €".
export function cmimiShfaqur(s: Sherbim): string {
  const v = Object.values(s.cmimet);
  const min = Math.min(...v);
  const max = Math.max(...v);
  return min === max ? cmimiTekst(min) : `${min} – ${max} €`;
}

export function cmimiNga(kategoria: KategoriaId): number {
  return Math.min(...sherbimet.filter((s) => s.kategoria === kategoria).flatMap((s) => Object.values(s.cmimet)));
}

export type Specialist = {
  id: SpecialistId;
  emri: string;
  roli: string;
  kategorite: KategoriaId[];
  shenimi?: string; // tregohet nën listën e shërbimeve të thonjve
  foto?: ImageSource; // shtoje portretin e vërtetë kur ta kesh
};

export const specialistet: Specialist[] = [
  { id: "erta", emri: "Erta", roli: "Thonj", kategorite: ["thonj"], shenimi: "Dizajnet paguhen ekstra." },
  { id: "alisa", emri: "Alisa", roli: "Thonj", kategorite: ["thonj"], shenimi: "Dizajnet paguhen ekstra (15 – 25 €)." },
  { id: "shpresa", emri: "Shpresa", roli: "Prerje flokësh dhe qerpikë", kategorite: ["floke", "qerpike"] },
];

export const oret = ["10:00", "10:30", "11:00", "11:30", "12:00", "13:00", "14:00", "15:00", "16:00"];
export const oretEZena = ["10:30", "12:00", "15:00"];

export type FotoGalerie = {
  id: string;
  foto: ImageSource;
  kategoria: "thonj" | "floke" | "qerpike" | "salloni";
  pershkrimi: string;
};

export const galeria: FotoGalerie[] = [
  { id: "g1", foto: fotot.thonjDantella, kategoria: "thonj", pershkrimi: "Thonj me dantellë të zezë" },
  { id: "g2", foto: fotot.thonjBordo, kategoria: "thonj", pershkrimi: "Thonj bordo me detaje të arta" },
  { id: "g3", foto: fotot.flokeGjata, kategoria: "floke", pershkrimi: "Flokë të gjatë me ngjyrë të ngrohtë" },
  { id: "g4", foto: fotot.thonjNgjyra, kategoria: "thonj", pershkrimi: "Thonj me dizajn shumëngjyrësh" },
  { id: "g5", foto: fotot.qerpikaVetulla, kategoria: "qerpike", pershkrimi: "Qerpikë dhe vetulla" },
  { id: "g6", foto: fotot.thonjBleta, kategoria: "thonj", pershkrimi: "Thonj të verdhë me bletë" },
  { id: "g7", foto: fotot.flokeBob, kategoria: "floke", pershkrimi: "Prerje bob e stilizuar" },
  { id: "g8", foto: fotot.qerpikaSy, kategoria: "qerpike", pershkrimi: "Qerpikë të ngritur" },
  { id: "g9", foto: fotot.thonjKafe, kategoria: "thonj", pershkrimi: "Thonj të bardhë dhe të artë" },
  { id: "g10", foto: fotot.sallPasqyra, kategoria: "salloni", pershkrimi: "Brendësia e sallonit" },
  { id: "g11", foto: fotot.sallDivan, kategoria: "salloni", pershkrimi: "Këndi i pritjes" },
  { id: "g12", foto: fotot.sallPedikyr, kategoria: "salloni", pershkrimi: "Karrigia e pedikyrit" },
];