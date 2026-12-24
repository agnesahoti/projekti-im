import type { Session } from "@supabase/supabase-js";
import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function RootLayout() {
  const [session, setSession] = useState<Session | null>(null);
  const [gati, setGati] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setGati(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_ngjarja, s) => {
      setSession(s);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  if (!gati) return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!session}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="sherbimet" />
        <Stack.Screen name="specialisti" />
        <Stack.Screen name="orari" />
        <Stack.Screen name="galeria" />
        <Stack.Screen name="ofertat" />
        <Stack.Screen name="historiku" />
        <Stack.Screen name="redakto-profilin" />
      </Stack.Protected>
      <Stack.Protected guard={!session}>
        <Stack.Screen name="login" />
      </Stack.Protected>
    </Stack>
  );
}