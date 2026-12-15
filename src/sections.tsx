import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import useEmbla from "embla-carousel-react";
import { active, dateOnly, day, db, path, when, type Item } from "./data";
export function Directory({ items }: { items: Item[] }) {
  return items.map((a) => (
    <Link className="row" to={path(a)} key={path(a)}>
      {a.image && (
        <img
          loading="lazy"
          srcSet={
            a.image.startsWith("/images/")
              ? a.image.replace("/images/", "/images/s") +
                " 740w, " +
                a.image +
                " 1500w"
              : undefined
          }
          sizes="(max-width:760px) 90vw, 30vw"
          src={a.image}
          alt=""
        />
      )}
      <div>
        <small>{a.starts ? a.category + " · " + when(a) : a.category}</small>
        <h3>{a.title}</h3>
        {a.kind === "courses"
          ? a.body.split("\n")[0]
          : a.starts
            ? active(a)
              ? a.booking === "closed"
                ? "Closed"
                : "Registration details"
              : "Past event"
            : null}
      </div>
      <span>↗</span>
    </Link>
  ));
}
export function Events({ items, mode }: { items: Item[]; mode: string }) {
  const [cat, c] = useState("All"),
    [query, q] = useState(""),
    [date, d] = useState(""),
    [m, set] = useState(day().slice(0, 7));
  const calendar = mode === "events/calendar",
    past = mode === "events/past";
  const filtered = items.filter(
    (a) =>
      (calendar || active(a) !== past) &&
      (cat === "All" || a.category === cat) &&
      a.title.toLowerCase().includes(query.toLowerCase()) &&
      day(new Date(a.starts!)).startsWith(date || (calendar ? m : "")),
  );
  const shift = (n: number) => {
    set(
      new Date(Date.UTC(+m.slice(0, 4), +m.slice(5) - 1 + n, 1))
        .toISOString()
        .slice(0, 7),
    );
    d("");
  };
  const first = filtered.find((a) => a.featured) || filtered[0];
  return (
    <>
      <div className="buttons event-links">
        <Link to="/events">Upcoming ↗</Link>
        <Link to="/events/calendar">Event Calendar ↗</Link>
        <Link to="/events/past">Past Events ↗</Link>
      </div>
      <div className="buttons event-types">
        {["All", ...new Set(items.map((a) => a.category).filter(Boolean))].map(
          (t) => (
            <button aria-pressed={cat === t} key={t} onClick={() => c(t)}>
              {t}
            </button>
          ),
        )}
      </div>
      {mode && (
        <div className="buttons">
          <input
            placeholder="Search events"
            aria-label="Search events"
            onChange={(e) => q(e.target.value)}
          />
          <input
            aria-label="Date filter"
            type={calendar ? "month" : "date"}
            value={calendar ? m : date}
            onChange={(e) => {
              if (calendar && e.target.value) {
                set(e.target.value);
                d("");
              } else d(e.target.value);
            }}
          />
        </div>
      )}
      {calendar && (
        <div className="month-nav">
          <button aria-label="Previous month" onClick={() => shift(-1)}>
            ←
          </button>
          <strong>
            {new Date(m + "-01").toLocaleDateString("en-IN", {
              month: "long",
              year: "numeric",
              timeZone: "UTC",
            })}
          </strong>
          <button aria-label="Next month" onClick={() => shift(1)}>
            →
          </button>
        </div>
      )}
      {calendar && (
        <div className="calendar">
          {"SMTWTFS".split("").map((t, i) => (
            <b key={i}>{t}</b>
          ))}
          {Array.from(
            { length: new Date(+m.slice(0, 4), +m.slice(5), 0).getDate() },
            (_, i) => {
              const v = m + "-" + String(i + 1).padStart(2, "0");
              return (
                <button
                  key={v}
                  style={{
                    gridColumnStart: i
                      ? undefined
                      : new Date(v).getUTCDay() + 1,
                  }}
                  aria-pressed={date === v}
                  onClick={() => d(v === date ? "" : v)}
                >
                  {i + 1}
                  {items.some((a) => day(new Date(a.starts!)) === v) && " •"}
                </button>
              );
            },
          )}
        </div>
      )}
      {!first ? (
        <p>
          {!calendar && !past && !query && !date && cat === "All"
            ? "More cultural experiences coming soon."
            : "No events match this selection."}{" "}
          <Link to="/events/past">Browse the archive ↗</Link>
        </p>
      ) : (
        <>
          {(!mode || mode === "events") && (
            <div className="split feature-event">
              <img
                loading="lazy"
                className="poster"
                src={first.image}
                alt={first.title}
              />
              <div>
                <small>
                  {first.category}　/　{when(first)}
                </small>
                <h2>{first.title}</h2>

                <p>{first.body}</p>
                <Link className="btn" to={path(first)}>
                  Registration details ↗
                </Link>
              </div>
            </div>
          )}
          {past ? (
            [
              ...new Set(
                filtered.map((a) => day(new Date(a.starts!)).slice(0, 4)),
              ),
            ]
              .reverse()
              .map((year) => (
                <div key={year}>
                  <h3>{year}</h3>
                  <Directory
                    items={filtered
                      .filter((a) => day(new Date(a.starts!)).startsWith(year))
                      .reverse()}
                  />
                </div>
              ))
          ) : (
            <Directory
              items={calendar ? filtered : filtered.filter((a) => a !== first)}
            />
          )}
        </>
      )}
    </>
  );
}
export function Gallery({ items, initial }: { items: Item[]; initial?: Item }) {
  const [cat, set] = useState("All"),
    [i, go] = useState(Math.max(0, items.indexOf(initial!))),
    [zoom, z] = useState(false),
    ref = useRef<HTMLDialogElement>(null),
    x = useRef(0);
  const list = items.filter((a) => cat === "All" || cat === a.category);
  function move(n: number) {
    go((i + n + list.length) % list.length);
    z(false);
  }
  useEffect(() => {
    if (initial && !ref.current?.open) ref.current?.showModal();
  }, [initial]);
  return (
    <>
      <div className="buttons">
        {["All", ...new Set(items.map((a) => a.category))].map((t) => (
          <button
            key={t}
            aria-pressed={cat === t}
            onClick={() => {
              set(t);
              go(0);
            }}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="gallery">
        {list.map((a, j) => (
          <button
            key={a.slug}
            onClick={() => {
              go(j);
              z(false);
              ref.current?.showModal();
            }}
          >
            <img
              loading="lazy"
              srcSet={
                a.image.startsWith("/images/")
                  ? a.image.replace("/images/", "/images/s") +
                    " 740w, " +
                    a.image +
                    " 1500w"
                  : undefined
              }
              sizes="(max-width:760px) 90vw, 30vw"
              src={a.image}
              alt=""
            />
            {a.title}
          </button>
        ))}
      </div>
      <dialog
        aria-label="Gallery viewer"
        className="lightbox"
        data-lenis-prevent
        ref={ref}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
        onTouchStart={(e) => (x.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = x.current - e.changedTouches[0].clientX;
          if (Math.abs(dx) > 50 && !zoom) move(Math.sign(dx));
        }}
      >
        <div className="buttons">
          <button onClick={() => ref.current?.close()}>Close ×</button>
          <button onClick={() => move(-1)}>← Previous</button>
          <button onClick={() => move(1)}>Next →</button>
          <button onClick={() => z(!zoom)}>Zoom</button>
          {i + 1} / {list.length}　{list[i]?.title}
        </div>
        <img
          className={zoom ? "zoom" : "poster"}
          src={list[i]?.image}
          alt={list[i]?.title}
        />
      </dialog>
    </>
  );
}
export function Spaces({ items }: { items: Item[] }) {
  const [ref, api] = useEmbla({ loop: true });
  return (
    <>
      <div className="overflow-hidden" ref={ref}>
        <div className="flex">
          {items.map((a, i) => (
            <div className="flex-none w-full" key={a.slug}>
              <img
                className="wide"
                loading="lazy"
                src={a.image}
                alt={a.title}
              />
              <h3>
                0{i + 1}　{a.title}
              </h3>
              <p>{a.body}</p>
              <Link to={path(a)}>Explore & enquire ↗</Link>
            </div>
          ))}
        </div>
      </div>
      <div className="buttons">
        {items.map((a, i) => (
          <button key={i} onClick={() => api?.scrollTo(i)}>
            <img loading="lazy" width="100" src={a.image} alt={a.title} />
          </button>
        ))}
      </div>
    </>
  );
}
export function Visit({ compact = false }: { compact?: boolean }) {
  return (
    <div className="split">
      <div>
        <h3>Jagannatha Centre for Art & Culture</h3>
        <p>
          Kannada Sahitya Parishad Road, Vijayanagar, diagonally opposite Oyster
          Bay Restaurant, Mysuru, Karnataka 570017
        </p>
        <a href="tel:+917899033303">+91 78990 33303</a> ·{" "}
        <a href="mailto:Info@jcacmysuru.com">Info@jcacmysuru.com</a>
        <p>
          For opening times, parking and access arrangements, please contact the
          centre before travelling.
        </p>
        <a className="btn" href="https://maps.app.goo.gl/TTShJHz87MBRPSdJ9">
          Get directions ↗
        </a>
      </div>
      {!compact && (
        <iframe
          loading="lazy"
          title="Map of JCAC"
          width="100%"
          height="360"
          src={
            import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL ||
            "https://maps.google.com/maps?q=Jagannatha+Centre+for+Art+and+Culture+Mysuru&output=embed"
          }
        />
      )}
    </div>
  );
}
export function Form({
  kind,
  a,
  initialEmail,
}: {
  kind: string;
  a?: Item;
  initialEmail?: string;
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: initialEmail
      ? ({ email: initialEmail } as Record<string, unknown>)
      : undefined,
  });
  const [msg, set] = useState("");
  const news = kind === "newsletter",
    event = kind === "events";
  return (
    <form
      onSubmit={handleSubmit(async (values) => {
        if (!z.email().safeParse(values.email).success)
          return set("Enter a valid email.");
        set("");
        if (!db) return set("Preview only. Please contact JCAC directly.");
        try {
          const { error } = await db.functions.invoke("submit", {
            body: { ...values, kind, subject: a?.id },
          });
          if (error) throw error;
          reset();
          set("Thank you. Your submission was received.");
        } catch {
          set(
            "Unable to submit. Check your details, availability and previous submissions or contact JCAC.",
          );
        }
      })}
    >
      <h3>
        {news
          ? "Letters from JCAC"
          : event
            ? "Register"
            : kind === "volunteer"
              ? "Volunteer application"
              : "Enquire with JCAC"}
      </h3>
      {!news && (
        <label>
          Full name
          <input
            required
            minLength={2}
            autoComplete="name"
            aria-label="Full name"
            {...register("name")}
          />
        </label>
      )}
      <label>
        Email
        <input
          required
          type="email"
          aria-label="Email"
          autoComplete="email"
          {...register("email")}
        />
      </label>
      {!news && (
        <>
          <label>
            Phone
            <input
              required
              pattern="[+0-9 ]{8,18}"
              aria-label="Phone"
              autoComplete="tel"
              type="tel"
              {...register("phone")}
            />
          </label>
          {event ? (
            <label>
              Attendees
              <input
                type="number"
                min="1"
                max="10"
                defaultValue="1"
                required
                {...register("count", { valueAsNumber: true })}
              />
            </label>
          ) : (
            <label>
              Message
              <textarea
                required
                rows={3}
                aria-label="Message"
                {...register("message")}
              />
            </label>
          )}
        </>
      )}
      <input hidden tabIndex={-1} {...register("website")} />
      <label>
        <input type="checkbox" required {...register("consent")} /> I agree to
        JCAC storing my details and contacting me about this{" "}
        {news ? "subscription" : "request"}.
      </label>
      <button className="btn" disabled={isSubmitting}>
        {isSubmitting
          ? "Sending…"
          : db
            ? "Submit ↗"
            : "Preview only · Check details"}
      </button>
      <output>{msg}</output>
      <a href="https://wa.me/917899033303">WhatsApp JCAC ↗</a>
    </form>
  );
}
export function Detail({ a, items }: { a: Item; items: Item[] }) {
  const stamp = (s: string) =>
    new Date(s).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  return (
    <>
      <div className="split">
        <img className="poster" src={a.image} alt={a.title} />
        <div>
          <small>{a.category}</small>
          <h3>{when(a)}</h3>
          <p>{a.body}</p>
          {a.starts && (
            <div className="buttons">
              {!active(a) || a.booking === "closed" ? (
                "Registration closed"
              ) : a.booking === "internal" ? (
                <Form kind="events" a={a} />
              ) : (
                <a
                  className="btn"
                  href={
                    a.booking?.startsWith("https://")
                      ? a.booking
                      : "https://wa.me/917899033303"
                  }
                >
                  Register ↗
                </a>
              )}
              <a
                href={
                  "https://calendar.google.com/calendar/render?action=TEMPLATE&location=JCAC+Mysuru&text=" +
                  encodeURIComponent(a.title) +
                  "&dates=" +
                  (dateOnly(a)
                    ? day(new Date(a.starts)).replaceAll("-", "")
                    : stamp(a.starts)) +
                  "/" +
                  (dateOnly(a)
                    ? day(new Date(Date.parse(a.starts) + 86400000)).replaceAll(
                        "-",
                        "",
                      )
                    : stamp(a.ends || a.starts))
                }
              >
                Add to calendar ↗
              </a>
              <button
                onClick={async (e) => {
                  const b = e.currentTarget;
                  await navigator.clipboard.writeText(location.href);
                  b.textContent = "Link copied";
                }}
              >
                Copy link
              </button>
            </div>
          )}
          {a.category !== "Workshop archive" &&
            ["courses", "spaces", "workshops"].includes(a.kind) && (
              <Form kind={a.kind} a={a} />
            )}
        </div>
      </div>
      {a.kind === "spaces" && <Visit />}
      {a.kind === "spaces" && (
        <Gallery
          items={items.filter(
            (b) => b.kind === "gallery" && b.category === "Architecture",
          )}
        />
      )}
      {a.kind === "festivals" && (
        <Gallery
          items={items.filter(
            (b) => b.kind === "gallery" && b.category === "Festivals",
          )}
        />
      )}
      {a.kind === "workshops" && <JumpToGallery a={a} items={items} />}
      {a.kind === "courses" && (
        <Link to="/academy/schedule">Class schedule ↗</Link>
      )}
      {items.some((b) => b.kind === a.kind && b !== a) && (
        <h3>Related {a.kind}</h3>
      )}
      <Directory
        items={items
          .filter(
            (b) =>
              b.kind === a.kind &&
              b !== a &&
              (a.kind !== "pages" ||
                (b.slug.startsWith("about") && a.slug.startsWith("about"))),
          )
          .slice(0, 3)}
      />
    </>
  );
}

function JumpToGallery({ a, items }: { a: Item; items: Item[] }) {
  const image = items.find((b) => b.kind === "gallery" && a.image === b.image);
  return image ? (
    <Link to={path(image)}>View workshop photograph ↗</Link>
  ) : null;
}
