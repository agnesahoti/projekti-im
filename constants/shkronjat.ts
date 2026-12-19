import { Platform } from "react-native";

// Shkronja serif për titujt (pa paketa shtesë): Georgia në iPhone, serif në Android.
export const serif = Platform.select({ ios: "Georgia", default: "serif" });
