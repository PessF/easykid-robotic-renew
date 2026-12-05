import { cookies } from "next/headers";
import { languageCookie, type Locale } from "./messages";

export async function getLocale(): Promise<Locale> {
  return (await cookies()).get(languageCookie)?.value === "en" ? "en" : "th";
}
