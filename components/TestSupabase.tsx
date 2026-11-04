import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { supabase } from "../lib/supabase";

export default function TestSupabase() {
  const [emrat, setEmrat] = useState<string[]>([]);
  const [gabim, setGabim] = useState<string | null>(null);

  useEffect(() => {
    supabase
      .from("bizneset")
      .select("emri")
      .then(({ data, error }) => {
        if (error) setGabim(error.message);
        else setEmrat((data ?? []).map((r) => r.emri));
      });
  }, []);

  return (
    <View style={{ marginBottom: 12 }}>
      <Text style={{ fontWeight: "700" }}>Nga Supabase:</Text>
      {gabim ? (
        <Text>Gabim: {gabim}</Text>
      ) : (
        emrat.map((e) => <Text key={e}>- {e}</Text>)
      )}
    </View>
  );
}