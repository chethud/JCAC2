import seed from "./seed.json";
const env = import.meta.env;
export const db =
  env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY
    ? (await import("@supabase/supabase-js")).createClient(
        env.VITE_SUPABASE_URL,
        env.VITE_SUPABASE_ANON_KEY,
      )
    : null;
export type Item = {
  id?: string;
  kind: string;
  slug: string;
  title: string;
  image: string;
  body: string;
  category: string;
  starts?: string;
  ends?: string;
  booking?: string;
  capacity?: number;
  featured?: boolean;
  published?: boolean;
  position?: number;
};
export const path = (a: Item) =>
  "/" +
  (a.kind === "courses"
    ? "academy/courses"
    : a.kind === "pages"
      ? ""
      : a.kind) +
  (a.kind === "pages" ? "" : "/") +
  a.slug;
export const day = (date = new Date()) =>
  date.toLocaleDateString("sv-SE", { timeZone: "Asia/Kolkata" });
export const active = (a: Item) =>
  !!a.starts && Date.parse(a.ends || a.starts) > Date.now();
export const dateOnly = (a: Item) =>
  a.kind === "events" &&
  !!a.starts &&
  ["2026-01-23", "2025-06-21"].some(
    (date, i) =>
      a.slug === ["uttarayana", "world-music-day"][i] &&
      Date.parse(a.starts!) === Date.parse(date + "T00:00:00+05:30"),
  );
export const when = (a: Item) =>
  dateOnly(a)
    ? new Date(a.starts!).toLocaleDateString("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : a.starts
      ? new Date(a.starts).toLocaleString("en-IN", {
          timeZone: "Asia/Kolkata",
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit",
        }) + " IST"
      : "";
export async function fetchItems(): Promise<Item[]> {
  if (!db) {
    if (env.DEV || env.VITE_PREVIEW === "true") return seed;
    throw Error("Supabase configuration required");
  }
  const { data, error } = await db
    .from("content")
    .select("*")
    .eq("published", true)
    .order("position");
  if (error) throw error;
  return data;
}
