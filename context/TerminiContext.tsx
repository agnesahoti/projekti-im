import { createContext, useContext, useState, type ReactNode } from "react";
import { Alert } from "react-native";
import { supabase } from "../lib/supabase";

export type Termin = {
  biznesId: string;
  biznesEmri: string;
  sherbimi: string;
  kohezgjatja: string;
  cmimi: string;
  data: string;
  ora: string;
  para: number;
};

type Vlerat = {
  termini: Termin | null;
  rezervo: (t: Termin) => void;
  anulo: () => void;
};

const emratKlienteve = [
  "Besnik",
  "Valon",
  "Dren",
  "Lirim",
  "Arlind",
];

const TerminiContext = createContext<Vlerat | null>(null);

export function TerminiProvider({ children }: { children: ReactNode }) {
  const [termini, setTermini] = useState<Termin | null>(null);
  const [radhaEmrave, setRadhaEmrave] = useState(0);

  const rezervo = async (t: Termin) => {
    const emri = emratKlienteve[radhaEmrave % emratKlienteve.length];

    const { error } = await supabase.from("Terminet").insert({
      emri_klientit: emri,
      ora: t.ora,
      sherbimi: t.sherbimi,
      biznesi_id: Number(t.biznesId),
      data: t.data,
    });

    if (error) {
      Alert.alert("Gabim", error.message);
      return;
    }

    setTermini(t);
    setRadhaEmrave((nr) => nr + 1);
    Alert.alert("Sukses", `Termini u ruajt për ${emri}!`);
  };

  return (
    <TerminiContext.Provider
      value={{
        termini,
        rezervo,
        anulo: () => setTermini(null),
      }}
    >
      {children}
    </TerminiContext.Provider>
  );
}

export function useTermini(): Vlerat {
  const vlerat = useContext(TerminiContext);

  if (!vlerat) {
    throw new Error("useTermini duhet përdorur brenda TerminiProvider");
  }

  return vlerat;
}