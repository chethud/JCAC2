import {
  Founder,
  Architecture,
  Workshops,
  Pair,
  Archive,
  Invitation,
} from "./Showcases";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Play,
  Pause,
  X,
} from "lucide-react";
import gsap from "gsap";
import { active, db, path, type Item } from "./data";
import { lazy, Suspense } from "react";
const Form = lazy(() =>
  import("./sections").then((m) => ({ default: m.Form })),
);
import "./heritage.css";

const number = (value: number) => String(value).padStart(2, "0");
const smallImage = (src: string) =>
  /^\/images\/\d+\.webp$/.test(src)
    ? src.replace("/images/", "/images/s") + " 740w, " + src + " 1920w"
    : undefined;
function Action({
  to,
  label,
  kind = "text",
}: {
  to: string;
  label: string;
  kind?: string;
}) {
  return (
    <Link to={to} className={"h-action " + kind}>
      {label}
      <ArrowUpRight size={17} />
    </Link>
  );
}
function Motif() {
  return (
    <svg
      viewBox="0 0 180 230"
      aria-hidden="true"
      className="architecture"
      fill="none"
      stroke="currentColor"
      strokeWidth=".85"
    >
      {[0, 5, 11, 18].map((n) => (
        <path
          key={n}
          transform={"translate(0 " + n + ")"}
          d="M5 230V126Q5 79 34 74 Q29 48 56 46 Q55 26 90 6 Q125 26 124 46 Q151 48 146 74 Q175 79 175 126V230"
        />
      ))}
      {[0, 1].map((n) => (
        <g key={n} transform={n ? "translate(180 0) scale(-1 1)" : undefined}>
          <path d="M0 228V93Q5 66 25 66 Q20 43 46 37 Q52 13 90 0 M0 128H23V137H0M2 142H23M21 142V230M8 143V230M13 143V230M17 143V230M13 128Q12 91 47 87 Q40 64 70 61 Q60 49 90 33" />
          {Array.from({ length: 8 }, (_, i) => (
            <path
              key={i}
              d={
                "M90 7 Q" +
                (52 + i * 4) +
                " " +
                (20 + i * 3) +
                " " +
                (53 + i * 4) +
                " 46"
              }
            />
          ))}
        </g>
      ))}
    </svg>
  );
}
function CinematicHero({ slides, body }: { slides: Item[]; body?: string }) {
  const [index, setIndex] = useState(0),
    [paused, setPaused] = useState(
      () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  const [ready, load] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => load(true), 3000);
    return () => clearTimeout(t);
  }, []);
  const touch = useRef<[number, number] | null>(null);
  const total = slides.length,
    current = index % Math.max(1, total);
  const step = (n: number) => {
    if (total > 1) {
      load(true);
      setIndex((current + n + total) % total);
    }
  };
  useEffect(() => {
    if (paused || total < 2) return;
    const timer = setTimeout(() => setIndex((current + 1) % total), 7500);
    return () => clearTimeout(timer);
  }, [total, current, paused]);
  return (
    <section
      className="cinema"
      aria-label="JCAC Mysuru"
      aria-roledescription="carousel"
      onFocus={(e) => {
        if (
          !e.currentTarget.contains(e.relatedTarget) &&
          e.target.matches(":focus-visible")
        )
          setPaused(true);
      }}
      onKeyDown={(e) => {
        if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
          e.preventDefault();
          setPaused(true);
          step(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      onTouchStart={(e) => {
        touch.current = [e.touches[0].clientX, e.touches[0].clientY];
      }}
      onTouchEnd={(e) => {
        if (!touch.current || total < 2) return;
        const [x, y] = touch.current;
        touch.current = null;
        const dx = x - e.changedTouches[0].clientX;
        if (
          Math.abs(dx) > 45 &&
          Math.abs(dx) > Math.abs(y - e.changedTouches[0].clientY)
        )
          step(Math.sign(dx));
      }}
    >
      {slides.map((a, j) =>
        !ready && j !== current ? null : (
          <img
            className={"still-frame " + (current === j ? "visible-frame" : "")}
            src={a.image}
            srcSet={smallImage(a.image)}
            sizes="100vw"
            key={a.slug}
            alt={
              a.image === "/images/7.webp"
                ? "Brick and concrete entrance hall at JCAC Mysuru"
                : a.title
            }
            aria-hidden={current !== j}
            fetchPriority={j ? "low" : "high"}
            loading={j ? "lazy" : "eager"}
          />
        ),
      )}
      <small className="serial">
        {number(current + 1)}　/　The Art of Heritage
      </small>
      <div className="hero-caption">
        <small>Jagannatha Centre for Art & Culture</small>
        <h1>
          <span>Where Heritage</span>
          <em>Meets Expression.</em>
        </h1>
        <p>
          {body ||
            "A living celebration of art, culture, creativity, and human connection in the heart of Mysuru."}
        </p>
        <div className="hero-actions">
          <Action to="/about" label="Discover JCAC" kind="filled" />
          <Action to="/events" label="Explore Events" />
        </div>
      </div>
      <div className="cinema-bottom">
        <Link to="/visit">
          <MapPin size={16} /> Mysuru, India
        </Link>
        {total > 1 && (
          <div className="slide-nav">
            <span aria-live={paused ? "polite" : "off"}>
              {number(current + 1)}
            </span>
            <div className="slide-meter">
              <i style={{ width: ((current + 1) * 100) / total + "%" }} />
            </div>
            {number(total)}
            <button
              aria-label={paused ? "Play" : "Pause"}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play size={15} /> : <Pause size={15} />}
            </button>
            <button aria-label="Previous slide" onClick={() => step(-1)}>
              <ArrowLeft />
            </button>
            <button aria-label="Next slide" onClick={() => step(1)}>
              <ArrowRight />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
const collection = [
  ["Movement", "The Art of Dance", "academy/dance", 30],
  ["Rhythm", "The World of Music", "academy/music", 33],
  ["Expression", "Art & Exhibitions", "exhibitions", 37],
] as const;
function Discover({ items }: { items: Item[] }) {
  return (
    <>
      <div className="disciplines">
        {["Art", "Culture", "Music", "Dance", "Theatre", "Community"].map(
          (word) => (
            <span key={word}>{word}</span>
          ),
        )}
      </div>
      <section className="h-discover">
        <div className="h-intro">
          <div>
            <small>01 / Discover JCAC</small>
            <h2>
              Culture Has
              <br />
              <em>Many Voices.</em>
            </h2>
          </div>
          <div>
            <p>
              Discover the many expressions of art, culture, learning, and
              creativity that make JCAC a living cultural destination.
            </p>
            <Action to="/gallery" label="Explore the Gallery" />
          </div>
        </div>
        <div className="h-collection">
          {collection.map(([label, title, to, img], i) => (
            <Link to={"/" + to} key={label}>
              <img
                loading="lazy"
                alt=""
                src={"/images/" + img + ".webp"}
                srcSet={smallImage("/images/" + img + ".webp")}
                sizes="(max-width:700px) 100vw, 48vw"
              />
              <div>
                <small>
                  {number(i + 1)} / {label}
                </small>
                <h3>{title}</h3>
                <span>
                  Explore <ArrowUpRight size={17} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Founder items={items} />
      <Architecture items={items} />
      <section className="academy-band">
        <img
          loading="lazy"
          src="/images/50.webp"
          alt="Kathak class at Aaroha Academy"
          srcSet={smallImage("/images/50.webp")}
          sizes="(max-width:700px) 100vw, 55vw"
        />
        <Motif />
        <div>
          <small>Aaroha Academy</small>
          <h2>Nurturing the Artist Within.</h2>
          <p>
            Learn, create and grow through our curated programs in dance, music
            and the performing arts.
          </p>
          <Action to="/academy" kind="filled" label="Explore Academy" />
        </div>
      </section>
    </>
  );
}
export function Upcoming({ events }: { events: Item[] }) {
  const upcoming = events
    .filter(active)
    .sort((a, b) => Date.parse(a.starts!) - Date.parse(b.starts!))
    .slice(0, 3);
  return (
    <section className="h-programme">
      <div>
        <small>What’s On</small>
        <h2>
          Upcoming
          <br />
          <em>Experiences.</em>
        </h2>
        <Action to="/events" label="View All Events" kind="outline-link" />
      </div>
      <div>
        {upcoming.length ? (
          upcoming.map((a) => {
            const date = new Date(a.starts!),
              format = (options: Intl.DateTimeFormatOptions) =>
                date.toLocaleDateString("en-IN", {
                  timeZone: "Asia/Kolkata",
                  ...options,
                });
            return (
              <Link className="h-event" key={a.slug} to={path(a)}>
                <time dateTime={a.starts}>
                  {format({ day: "2-digit" })}
                  <small>{format({ month: "short" })}</small>
                </time>
                <figure>
                  <img loading="lazy" src={a.image} alt="" />
                </figure>
                <div>
                  <h3>{a.title}</h3>
                  {a.category}　|　
                  {format({ year: "numeric", month: "short", day: "numeric" })}
                </div>
                <ArrowUpRight size={20} />
              </Link>
            );
          })
        ) : (
          <div className="coming">
            <p>More cultural experiences coming soon.</p>
            <Action to="/events/past" label="Explore Past Events" />
          </div>
        )}
      </div>
    </section>
  );
}
export function Heritage({ items }: { items: Item[] }) {
  const slides = items.filter((a) => a.kind === "slides");

  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-caption h1>*", {
        clipPath: "inset(0 0 100% 0)",
        stagger: 0.1,
        duration: 0.8,
      });
      gsap.from(".hero-caption p,.hero-actions", {
        opacity: 0,
        y: 12,
        stagger: 0.1,
        duration: 0.65,
      });
      gsap.utils
        .toArray<HTMLElement>(
          ".h-intro>div,.h-collection>a,.academy-band>div,.h-event,.folio>img,.folio .title-line",
        )
        .forEach((el, i) =>
          gsap.from(el, {
            clipPath: "inset(0 0 18% 0)",
            opacity: 0,
            y: 14,
            duration: 0.68,
            delay: (i % 3) * 0.05,
            scrollTrigger: { trigger: el, start: "top 97%", once: true },
          }),
        );
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className="heritage-page">
      <CinematicHero
        slides={
          slides.length
            ? slides
            : items.filter((a) => a.kind === "gallery").slice(0, 4)
        }
        body={
          items.find((a) => a.kind === "settings" && a.slug === "homepage")
            ?.body
        }
      />
      <Discover items={items} />
      <Workshops items={items} />
      <Pair items={items} />
      <Upcoming events={items.filter((a) => a.kind === "events")} />
      <Archive items={items} />
      <Invitation />
    </div>
  );
}
export function HeritageFooter({ items }: { items: Item[] }) {
  const modal = useRef<HTMLDialogElement>(null);
  const [opened, open] = useState(false);
  const [email, setEmail] = useState("");
  const columns: [string, string[][]][] = [
    [
      "Discover",
      [
        ["About JCAC", "about"],
        ["Founder’s Message", "about/founder"],
        ["Vision & Mission", "about/vision"],
        ["Festivals", "festivals"],
        ["Exhibitions", "exhibitions"],
      ],
    ],
    [
      "Academy",
      [
        ["Dance", "academy/dance"],
        ["Music", "academy/music"],
        ["Faculty", "academy/faculty"],
        ["Fees", "academy/fees"],
        ["Weekly schedule", "academy/schedule"],
      ],
    ],
    [
      "Our Spaces",
      items
        .filter((a) => a.kind === "spaces")
        .map((a) => [a.title, path(a).slice(1)]),
    ],
    [
      "More",
      [
        ["Gallery", "gallery"],
        ["Plan Your Visit", "visit"],
        ["Contact", "contact"],
        ["Volunteer", "volunteer"],
        ["Workshops", "workshops"],
      ],
    ],
  ];
  return (
    <footer className="h-footer">
      <Motif />
      <div className="foot-columns">
        <div className="foot-brand">
          <Link to="/">
            <img src="/images/3.webp" alt="JCAC home" />
          </Link>
          <div>
            <small>
              Jagannatha Centre
              <br />
              for Art & Culture
            </small>
            <span>
              A cultural destination in Mysuru for art, learning, performance
              and community.
            </span>
          </div>
        </div>
        {columns.map(([name, links]) => (
          <div key={name}>
            <strong>{name}</strong>
            {links.map(([label, url]) => (
              <Link key={url} to={"/" + url}>
                {label}
              </Link>
            ))}
          </div>
        ))}
        <div className="connect">
          <strong>Stay Connected</strong>
          <span>Letters from JCAC</span>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              open(true);
              modal.current?.showModal();
            }}
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Newsletter email"
              placeholder="Enter your email"
              required
            />
            <button aria-label="Newsletter">
              <ArrowUpRight size={18} />
            </button>
          </form>
          <div>
            <a
              href="https://www.instagram.com/jcacmysuru/"
              aria-label="Instagram"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17" cy="7" r=".6" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/p/Jagannatha-Center-For-Art-Culture-61577460962010/"
              aria-label="Facebook"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 12A10 10 0 1 0 10.4 22v-7H8v-3h2.4V9.7q0-4 4-4l2.2.2v2.6h-1.5q-1.7 0-1.7 1.6V12h3l-.5 3h-2.5v7A10 10 0 0 0 22 12" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="copyright">
        <span>
          © {new Date().getFullYear()} JCAC. All Rights Reserved.
          {!db && " · Local preview · submissions offline"}
        </span>
        {items
          .filter(
            (a) =>
              a.kind === "pages" &&
              ["privacy-policy", "terms-and-conditions"].includes(a.slug),
          )
          .map((a) => (
            <Link key={a.slug} to={path(a)}>
              {a.title}
            </Link>
          ))}
      </div>
      <dialog className="subscribe" aria-label="Newsletter" ref={modal}>
        <button
          className="close"
          aria-label="Close newsletter"
          onClick={() => modal.current?.close()}
        >
          <X />
        </button>
        {opened && (
          <Suspense fallback="Loading…">
            <Form key={email} kind="newsletter" initialEmail={email} />
          </Suspense>
        )}
      </dialog>
    </footer>
  );
}
