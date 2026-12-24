const ditet = ["Die", "Hën", "Mar", "Mër", "Enj", "Pre", "Sht"];
export const muajt = [
  "janar",
  "shkurt",
  "mars",
  "prill",
  "maj",
  "qershor",
  "korrik",
  "gusht",
  "shtator",
  "tetor",
  "nëntor",
  "dhjetor",
];

export type Dita = {
  emriDites: string;
  numri: number;
  etiketa: string;
};

// Kthen "n" ditët e radhës, duke filluar nga sot.
export function gjejDitet(n: number): Dita[] {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const emriDites = ditet[d.getDay()];
    const numri = d.getDate();
    return {
      emriDites,
      numri,
      etiketa: `${emriDites} ${numri} ${muajt[d.getMonth()].slice(0, 3)}`,
    };
  });
}

export function sotTekst(): string {
  const d = new Date();
  return `${ditet[d.getDay()]} ${d.getDate()} ${muajt[d.getMonth()]}`;
}

export function muajiTekst(): string {
  const m = muajt[new Date().getMonth()];
  return m.charAt(0).toUpperCase() + m.slice(1) + " " + new Date().getFullYear();
}
const MUAJT_SHKURT = ["jan", "shk", "mar", "pri", "maj", "qer", "kor", "gus", "sht", "nën", "dhj"];

// "Sht 19 dhj" + "11:00" -> Date (data e radhës që përputhet), ose null.
export function dataETerminit(data: string, ora: string): Date | null {
  const pjeset = data.trim().split(/\s+/); // [dita, numri, muaji]
  if (pjeset.length < 3) return null;
  const dita = Number(pjeset[1]);
  const muaji = MUAJT_SHKURT.indexOf(pjeset[2].toLowerCase());
  const [h, m] = ora.split(":").map(Number);
  if (!dita || muaji < 0 || Number.isNaN(h) || Number.isNaN(m)) return null;

  const tani = new Date();
  let d = new Date(tani.getFullYear(), muaji, dita, h, m, 0);
  // Nëse del shumë në të shkuarën (p.sh. termin në janar, tani dhjetor), është viti i ardhshëm.
  if (d.getTime() < tani.getTime() - 30 * 24 * 3600 * 1000) {
    d = new Date(tani.getFullYear() + 1, muaji, dita, h, m, 0);
  }
  return d;
}

// "Mar 22 dhj" për një datë (formati që ruhet te terminet).
export function etiketaEDates(d: Date): string {
  return `${ditet[d.getDay()]} ${d.getDate()} ${muajt[d.getMonth()].slice(0, 3)}`;
}

export function emriIMuajit(d: Date): string {
  const m = muajt[d.getMonth()];
  return `${m.charAt(0).toUpperCase()}${m.slice(1)} ${d.getFullYear()}`;
}