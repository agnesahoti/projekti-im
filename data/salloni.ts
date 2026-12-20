import type { ImageSource } from "expo-image";
import { fotot } from "./fotot";

// ÇMIMET, EMRAT E SPECIALISTËVE DHE OFERTAT JANË SHEMBUJ.
// Ndryshoji këtu dhe aplikacioni përditësohet kudo.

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
  { id: "thonj", emri: "Thonj", pershkrimi: "Manikyr, gel, akrilik", foto: fotot.thonjKafe },
  { id: "floke", emri: "Prerje flokësh", pershkrimi: "Prerje, feston, stilim", foto: fotot.flokeGjata },
  { id: "qerpike", emri: "Qerpikë", pershkrimi: "Vendosje dhe mbushje", foto: fotot.qerpikaSy },
];

export type Sherbim = {
  id: string;
  kategoria: KategoriaId;
  emri: string;
  minuta: number;
  cmimi: number; // në euro
  foto: ImageSource;
};

export const sherbimet: Sherbim[] = [
  { id: "manikyr-klasik", kategoria: "thonj", emri: "Manikyr klasik", minuta: 40, cmimi: 8, foto: fotot.thonjKafe },
  { id: "manikyr-gel", kategoria: "thonj", emri: "Manikyr me gel", minuta: 60, cmimi: 14, foto: fotot.thonjBleta },
  { id: "thonj-akrilik", kategoria: "thonj", emri: "Thonj akrilik", minuta: 90, cmimi: 25, foto: fotot.thonjGure },
  { id: "pedikyr", kategoria: "thonj", emri: "Pedikyr", minuta: 60, cmimi: 15, foto: fotot.sallPedikyr },
  { id: "manikyr-pedikyr", kategoria: "thonj", emri: "Manikyr + pedikyr (ofertë)", minuta: 100, cmimi: 32, foto: fotot.thonjBordo },
  { id: "prerje", kategoria: "floke", emri: "Prerje flokësh", minuta: 30, cmimi: 5, foto: fotot.flokeBob },
  { id: "prerje-feston", kategoria: "floke", emri: "Prerje dhe feston", minuta: 40, cmimi: 12, foto: fotot.flokeGjata },
  { id: "stilim", kategoria: "floke", emri: "Stilim flokësh", minuta: 45, cmimi: 10, foto: fotot.flokeGjata },
  { id: "ngritje-qerpikesh", kategoria: "qerpike", emri: "Ngritje qerpikësh", minuta: 60, cmimi: 22, foto: fotot.qerpikaSy },
  { id: "vendosje-qerpikesh", kategoria: "qerpike", emri: "Vendosje qerpikësh", minuta: 90, cmimi: 25, foto: fotot.qerpikaVetulla },
  { id: "mbushje-qerpikesh", kategoria: "qerpike", emri: "Mbushje qerpikësh", minuta: 60, cmimi: 20, foto: fotot.qerpikaVetulla },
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

export function cmimiNga(kategoria: KategoriaId): number {
  return Math.min(...sherbimet.filter((s) => s.kategoria === kategoria).map((s) => s.cmimi));
}

export type Specialist = {
  id: string;
  emri: string;
  roli: string;
  kategorite: KategoriaId[];
  terminiPare: string;
  foto?: ImageSource; // shtoje portretin e vërtetë kur ta kesh
};

export const specialistet: Specialist[] = [
  { id: "erta", emri: "Erta", roli: "Thonj", kategorite: ["thonj"], terminiPare: "Sot · 11:00" },
  { id: "alisa", emri: "Alisa", roli: "Thonj", kategorite: ["thonj"], terminiPare: "Sot · 13:00" },
  { id: "shpresa", emri: "Shpresa", roli: "Prerje flokësh dhe qerpikë", kategorite: ["floke", "qerpike"], terminiPare: "Sot · 12:30" },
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

export const ofertat = {
  kryesore: {
    sherbimId: "manikyr-pedikyr",
    zbritje: "−20%",
    titulli: "Manikyr + pedikyr",
    pershkrimi: "Dy shërbime në një vizitë",
    cmimiRi: 32,
    cmimiVjeter: 40,
    foto: fotot.thonjBordo,
  },
  teVogla: [
    {
      kategoria: "qerpike" as KategoriaId,
      zbritje: "−15%",
      titulli: "Qerpikë të reja",
      pershkrimi: "Për herën e parë",
      foto: fotot.qerpikaVetulla,
    },
    {
      kategoria: "floke" as KategoriaId,
      zbritje: "−10%",
      titulli: "Prerje + feston",
      pershkrimi: "Të mërkurave",
      foto: fotot.flokeBob,
    },
  ],
};