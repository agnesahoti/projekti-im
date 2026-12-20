import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import { supabase } from "./supabase";

const CELESI = "kujtesa_aktive";
const KANALI = "kujtesa";
const MINUTA_PARA = 60; // njoftimi vjen 1 orë para terminit

// Shfaq njoftimin edhe kur aplikacioni është i hapur.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const MUAJT = ["jan", "shk", "mar", "pri", "maj", "qer", "kor", "gus", "sht", "nën", "dhj"];

// "Sht 19 dhj" + "11:00" -> Date (data e radhës që përputhet)
function dataETerminit(data: string, ora: string): Date | null {
  const pjeset = data.trim().split(/\s+/); // [dita, numri, muaji]
  if (pjeset.length < 3) return null;
  const dita = Number(pjeset[1]);
  const muaji = MUAJT.indexOf(pjeset[2].toLowerCase());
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

export async function kujteseAktive(): Promise<boolean> {
  try {
    const v = await AsyncStorage.getItem(CELESI);
    return v !== "jo"; // e ndezur si parazgjedhje
  } catch {
    return true;
  }
}

export async function ruajKujtesen(aktive: boolean) {
  try {
    await AsyncStorage.setItem(CELESI, aktive ? "po" : "jo");
  } catch {}
}

// Kërkon lejen për njoftime. Kthen true nëse u dha.
export async function kerkoLejen(): Promise<boolean> {
  if (Platform.OS === "android") {
    try {
      await Notifications.setNotificationChannelAsync(KANALI, {
        name: "Kujtesa për terminet",
        importance: Notifications.AndroidImportance.HIGH,
      });
    } catch {
      // Expo Go mund ta refuzojë kanalin. Vazhdojmë me kanalin e parazgjedhur.
    }
  }
  try {
    const aktuale = await Notifications.getPermissionsAsync();
    if (aktuale.granted) return true;
    const eRe = await Notifications.requestPermissionsAsync();
    return eRe.granted;
  } catch {
    return false;
  }
}

// Fshin kujtesat e vjetra dhe i vendos nga e para për terminet e ardhshme.
export async function rifreskoKujtesat(): Promise<void> {
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
    if (!(await kujteseAktive())) return;
    if (!(await kerkoLejen())) return;

    const { data } = await supabase.from("terminet").select("sherbimi, data, ora, specialisti");
    const tani = Date.now();

    for (const t of data ?? []) {
      const d = dataETerminit(t.data, t.ora);
      if (!d) continue;
      const koha = new Date(d.getTime() - MINUTA_PARA * 60 * 1000);
      if (koha.getTime() <= tani) continue;

      await Notifications.scheduleNotificationAsync({
        content: {
          title: "Kujtesë për terminin tënd 💅",
          body: `${t.sherbimi}${t.specialisti ? ` me ${t.specialisti}` : ""} sot në ${t.ora}.`,
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: koha,
          ...(Platform.OS === "android" ? { channelId: KANALI } : {}),
        },
      });
    }
  } catch {
    // Kujtesat nuk duhet ta prishin aplikacionin nëse diçka dështon.
  }
}

// Thirret kur përdoruesi del nga llogaria, që kujtesat e tij të mos shfaqen te tjetri.
export async function fshiKujtesat(): Promise<void> {
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
  } catch {}
}

// Njoftim prove: del pas 2 sekondash kur ndizet kujtesa.
export async function njoftimProve(): Promise<void> {
  try {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Kujtesat u aktivizuan ✅",
        body: "Do të njoftohesh 1 orë para çdo termini.",
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 2,
        ...(Platform.OS === "android" ? { channelId: KANALI } : {}),
      },
    });
  } catch {}
}