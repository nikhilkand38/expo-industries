import { cookies } from "next/headers";
import { dictionaries, isLocale, LOCALE_COOKIE, type DictKey, type Locale } from "./i18n";

export async function getLocale(): Promise<Locale> {
  const v = (await cookies()).get(LOCALE_COOKIE)?.value;
  return isLocale(v) ? v : "en";
}

export async function getT() {
  const dict = dictionaries[await getLocale()];
  return (key: DictKey) => dict[key];
}
