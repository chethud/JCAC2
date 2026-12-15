import { createClient } from "npm:@supabase/supabase-js@2";
import { z } from "npm:zod@4";
const admin = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
);
const base = z.object({
  email: z.email().max(254),
  consent: z.literal(true),
  website: z.literal("").optional(),
});
const person = base.extend({
  name: z.string().trim().min(2).max(100),
  phone: z.string().regex(/^[+0-9 ]{8,18}$/),
});
const schema = z.union([
  base.extend({ kind: z.literal("newsletter") }),
  person.extend({
    kind: z.literal("events"),
    subject: z.uuid(),
    count: z.number().int().min(1).max(10),
  }),
  person.extend({
    kind: z.enum(["contact", "volunteer", "spaces", "courses", "workshops"]),
    subject: z.uuid().optional(),
    message: z.string().trim().min(1).max(3000),
  }),
]);
Deno.serve(async (req) => {
  const headers = {
    "Access-Control-Allow-Origin": Deno.env.get("SITE_ORIGIN")!,
    "Access-Control-Allow-Headers":
      "authorization, apikey, content-type, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
  };
  if (req.method === "OPTIONS") return new Response(null, { headers });
  try {
    if (
      req.method !== "POST" ||
      Number(req.headers.get("content-length")) > 16384
    )
      throw Error();
    const payload = schema.parse(await req.json());
    const address =
      req.headers.get("x-forwarded-for")?.split(",")[0] || payload.email;
    const client_hash = Array.from(
      new Uint8Array(
        await crypto.subtle.digest(
          "SHA-256",
          new TextEncoder().encode(Deno.env.get("RATE_SALT") + address),
        ),
      ),
    ).join("-");
    const { error } = await admin.rpc("receive", { payload, client_hash });
    if (error) throw error;
    return Response.json({ ok: true }, { headers });
  } catch {
    return Response.json({ ok: false }, { headers, status: 400 });
  }
});
