import { useState, useEffect } from "react";
import { db, type Item } from "./data";
const kinds =
  "slides pages events courses spaces workshops festivals exhibitions gallery journal settings announcements".split(
    " ",
  );
const blank: Item = {
  kind: "pages",
  slug: "",
  title: "",
  image: "",
  category: "",
  body: "",
  published: false,
  featured: false,
  position: 0,
};
type Row = Record<string, string>;
export default function Admin() {
  const [filter, select] = useState("");
  const [ok, auth] = useState(false),
    [status, msg] = useState(""),
    [rows, show] = useState<Row[]>([]),
    [mode, tab] = useState("content"),
    [q, query] = useState(""),
    [page, go] = useState(0),
    [edit, set] = useState<Item | null>(null),
    [tick, reload] = useState(0);
  async function verify() {
    if (!db) return;
    const { data } = await db.rpc("is_admin");
    auth(!!data);
    if (!data) {
      await db.auth.signOut();
      msg("Administrator access required.");
    }
  }
  useEffect(() => {
    db?.auth.getSession().then(({ data }) => {
      if (data.session) verify();
    });
  }, []);
  useEffect(() => {
    if (!ok || !db) return;
    let stop = false;
    msg("Loading…");
    show([]);
    if (mode === "media") {
      const bucket = db.storage.from("media");
      bucket
        .list("", { limit: 25, offset: page * 25, search: q })
        .then(({ data, error }) => {
          if (!stop) {
            show(
              (data || []).map((f) => ({
                id: f.id ?? f.name,
                name: f.name,
                url: bucket.getPublicUrl(f.name).data.publicUrl,
              })),
            );
            msg(error?.message || (!data?.length ? "No files" : ""));
          }
        });
      return () => {
        stop = true;
      };
    }
    const request = db
      .from(mode)
      .select("*")
      .order("created_at", { ascending: false })
      .range(page * 25, page * 25 + 24);
    if (filter) request.eq("kind", filter);
    if (q)
      request.ilike(
        mode === "content"
          ? "title"
          : mode === "submissions"
            ? "email"
            : "action",
        "%" + q + "%",
      );
    request.then(({ data, error }) => {
      if (!stop) {
        show(data || []);
        msg(error?.message || (!data?.length ? "No records" : ""));
      }
    });
    return () => {
      stop = true;
    };
  }, [ok, q, page, mode, tick, filter]);
  if (!db)
    return <section>Local preview · Connect Supabase to manage JCAC.</section>;
  if (!ok)
    return (
      <section>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            msg("Signing in…");
            const { error } = await db!.auth.signInWithPassword({
              email: String(f.get("email")),
              password: String(f.get("password")),
            });
            if (error) msg(error.message);
            else verify();
          }}
        >
          <h3>JCAC Administration</h3>
          <input name="email" type="email" required placeholder="Email" />
          <input
            name="password"
            type="password"
            required
            placeholder="Password"
          />
          <button>Sign in</button>
          {status}
        </form>
      </section>
    );
  return (
    <section>
      <h3>JCAC Administration</h3>
      <div className="buttons">
        {["content", "submissions", "audit_logs", "media"].map((k) => (
          <button
            key={k}
            onClick={() => {
              tab(k);
              select("");
              go(0);
              query("");
              set(null);
            }}
          >
            {k}
          </button>
        ))}
        <button
          onClick={async () => {
            await db!.auth.signOut();
            location.reload();
          }}
        >
          Sign out
        </button>
      </div>
      <p role="status">{status}</p>
      {edit ? (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (!confirm("Save these changes?")) return;
            const { error } = await db!.from("content").upsert(edit);
            if (error) return msg(error.message);
            set(null);
            reload(tick + 1);
          }}
        >
          <select
            value={edit.kind}
            onChange={(e) => set({ ...edit, kind: e.target.value })}
          >
            {kinds.map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
          {(
            [
              "title",
              "slug",
              "image",
              "category",
              "starts",
              "ends",
              "booking",
              "capacity",
              "position",
            ] as const
          ).map((k) => (
            <label key={k}>
              {k}
              <input
                required={["title", "slug"].includes(k)}
                placeholder={
                  k === "booking"
                    ? "internal, closed, contact or https URL"
                    : k === "starts" || k === "ends"
                      ? "ISO date and time with timezone"
                      : ""
                }
                value={edit[k] ?? ""}
                onChange={(e) =>
                  set({
                    ...edit,
                    [k]: ["capacity", "position"].includes(k)
                      ? e.target.value
                        ? +e.target.value
                        : null
                      : ["starts", "ends"].includes(k)
                        ? e.target.value || null
                        : e.target.value,
                  })
                }
              />
            </label>
          ))}
          <label>
            Upload to public media
            <input
              type="file"
              accept="image/*"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const bucket = db!.storage.from("media");
                msg("Uploading…");
                const { data, error } = await bucket.upload(
                  crypto.randomUUID(),
                  file,
                );
                if (error) return msg(error.message);
                set({
                  ...edit,
                  image: bucket.getPublicUrl(data.path).data.publicUrl,
                });
                msg("Uploaded");
              }}
            />
          </label>
          <textarea
            rows={6}
            aria-label="Body"
            value={edit.body}
            onChange={(e) => set({ ...edit, body: e.target.value })}
          />
          {(["published", "featured"] as const).map((k) => (
            <label key={k}>
              <input
                type="checkbox"
                checked={!!edit[k]}
                onChange={(e) => set({ ...edit, [k]: e.target.checked })}
              />{" "}
              {k}
            </label>
          ))}
          <button>Save</button>
          <button type="button" onClick={() => set(null)}>
            Cancel
          </button>
          {edit.id && (
            <button
              type="button"
              onClick={async () => {
                if (confirm("Delete record permanently?")) {
                  const { error } = await db!
                    .from("content")
                    .delete()
                    .eq("id", edit.id!);
                  if (error) return msg(error.message);
                  set(null);
                  reload(tick + 1);
                }
              }}
            >
              Delete
            </button>
          )}
        </form>
      ) : (
        <>
          <input
            placeholder={
              "Filter " +
              (mode === "content"
                ? "titles"
                : mode === "submissions"
                  ? "emails"
                  : "actions")
            }
            value={q}
            onChange={(e) => {
              query(e.target.value);
              go(0);
            }}
          />
          <div className="buttons">
            {mode === "content" && (
              <button onClick={() => set(blank)}>+ Create</button>
            )}
            {mode === "submissions" && !!rows.length && (
              <button
                onClick={() => {
                  const csv = [
                    Object.keys(rows[0]),
                    ...rows.map((r) => Object.values(r)),
                  ]
                    .map((row) =>
                      row
                        .map(
                          (v) =>
                            '"' +
                            String(v ?? "")
                              .replace(/^([\s]*[=+@-])/, "'$1")
                              .replaceAll('"', '""') +
                            '"',
                        )
                        .join(","),
                    )
                    .join("\r\n");
                  const a = document.createElement("a");
                  a.href = URL.createObjectURL(
                    new Blob([csv], { type: "text/csv" }),
                  );
                  a.download = "submissions.csv";
                  a.click();
                  URL.revokeObjectURL(a.href);
                }}
              >
                Export this page
              </button>
            )}
            <button disabled={!page} onClick={() => go(page - 1)}>
              Previous
            </button>
            {page + 1}
            <button disabled={rows.length < 25} onClick={() => go(page + 1)}>
              Next
            </button>
          </div>
          {["content", "submissions"].includes(mode) && (
            <select
              aria-label="Filter types"
              value={filter}
              onChange={(e) => {
                select(e.target.value);
                go(0);
              }}
            >
              <option value="">All types</option>
              {(mode === "content"
                ? kinds
                : [
                    "events",
                    "contact",
                    "volunteer",
                    "newsletter",
                    "courses",
                    "workshops",
                    "spaces",
                  ]
              ).map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          )}
          {rows.map((r) =>
            mode === "media" ? (
              <div className="row" key={r.id}>
                <img loading="lazy" src={r.url} alt={r.name} />
                <button
                  onClick={async () => {
                    await navigator.clipboard.writeText(r.url);
                    msg("Copied media URL");
                  }}
                >
                  Copy URL
                </button>
              </div>
            ) : mode === "content" ? (
              <button
                className="row w-full"
                key={r.id}
                onClick={() => set(r as unknown as Item)}
              >
                {r.kind} · {r.title} · {r.published ? "Published" : "Draft"} ✎
              </button>
            ) : (
              <pre
                className="whitespace-pre-wrap break-all border-b py-6"
                key={r.id}
              >
                {JSON.stringify(r, null, 2)}
              </pre>
            ),
          )}
        </>
      )}
    </section>
  );
}
