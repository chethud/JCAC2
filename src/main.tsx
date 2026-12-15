import { meta } from "./meta";
import { useState, useEffect, useRef, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Link, useLocation } from "react-router-dom";
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";
import { ArrowUpRight, ArrowUp, Search, MapPin, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { db, fetchItems, path, active, when, type Item } from "./data";
const Directory = lazy(() =>
  import("./sections").then((m) => ({ default: m.Directory })),
);
const Events = lazy(() =>
  import("./sections").then((m) => ({ default: m.Events })),
);
const Gallery = lazy(() =>
  import("./sections").then((m) => ({ default: m.Gallery })),
);
const Spaces = lazy(() =>
  import("./sections").then((m) => ({ default: m.Spaces })),
);
const Form = lazy(() =>
  import("./sections").then((m) => ({ default: m.Form })),
);
const Detail = lazy(() =>
  import("./sections").then((m) => ({ default: m.Detail })),
);
const Visit = lazy(() =>
  import("./sections").then((m) => ({ default: m.Visit })),
);
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource-variable/manrope";
import "./style.css";
import { Heritage, HeritageFooter } from "./Heritage";
gsap.registerPlugin(ScrollTrigger);
if (location.pathname === "/admin") {
  const tag = document.createElement("meta");
  tag.name = "robots";
  tag.content = "noindex";
  document.head.appendChild(tag);
}
const edition = /^\/demo-2(?:\/|$)/.test(location.pathname);
if (edition) document.documentElement.classList.add("edition");
import "./edition.css";
const Edition = lazy(() => import("./Edition"));
import "./museum.css";
const PublicPages = lazy(() => import("./PublicPages"));
const Admin = lazy(() => import("./Admin"));
const nav: Record<string, string> = {
  about: "Discover",
  events: "What’s On",
  academy: "Aaroha Academy",
  spaces: "Our Spaces",
  gallery: "Gallery",
  workshops: "Workshops",
  festivals: "Festivals",
  exhibitions: "Exhibitions",
  visit: "Plan Your Visit",
  volunteer: "Volunteer",
  contact: "Contact",
  "events/calendar": "Event Calendar",
  "events/past": "Past Events",
  "academy/faculty": "Faculty",
  "academy/schedule": "Class Schedule",
  "academy/dance": "Dance",
  "academy/music": "Music",
  search: "Search",
  "academy/fees": "Fees",
};
const links = Object.entries(nav);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

function Logo() {
  return (
    <Link to="/" className={edition ? "brand" : undefined}>
      <img className="logo" src="/images/3.webp" alt="JCAC home" />
      {edition && (
        <span>
          Jagannatha Centre
          <br />
          for Art & Culture
        </span>
      )}
    </Link>
  );
}
function Header({
  home,
  event,
  announcement,
}: {
  home: boolean;
  event?: Item;
  announcement?: Item;
}) {
  const menu = useRef<HTMLDialogElement>(null),
    [solid, set] = useState(scrollY > 45);
  useEffect(() => {
    const f = () => set(scrollY > 45);
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <>
      <header
        className={
          !edition
            ? "h-header" + (solid ? " scrolled" : "")
            : !home || solid
              ? "solid"
              : ""
        }
      >
        <div className="utility">
          <Link to="/visit">
            <MapPin size={14} />
            Mysuru, Karnataka
          </Link>
          {announcement ? (
            <Link to="/events">{announcement.title} ↗</Link>
          ) : event ? (
            <Link to={path(event)}>
              <span className="diamond" /> {event.title}　·　
              {when(event).split(",")[0]} <ArrowUpRight size={14} />
            </Link>
          ) : (
            <Link to="/academy">Explore classes at Aaroha Academy ↗</Link>
          )}
          <div>
            <Link to="/visit">Visit Us</Link>　│　
            <a
              href="https://www.instagram.com/jcacmysuru/"
              aria-label="Instagram"
            >
              <svg width="16" height="16" fill="none" stroke="currentColor">
                <rect x="1" y="1" width="14" height="14" rx="4" />
                <circle cx="8" cy="8" r="3.3" />
                <circle cx="12" cy="4" r=".6" />
              </svg>
            </a>
          </div>
        </div>
        <nav>
          <Logo />
          <div className="links">
            {links.slice(0, 5).map(([k, v]) => (
              <Link key={k} to={"/" + k}>
                {v}
              </Link>
            ))}
          </div>
          <div className="actions">
            <Link aria-label="Search" to="/search">
              <Search />
            </Link>
            <Link className="plan" to="/visit">
              Plan Your Visit <ArrowUpRight size={17} />
            </Link>
            <button
              aria-label="Open menu"
              onClick={() => menu.current?.showModal()}
            >
              <svg
                width="31"
                height="22"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M0 5H31 M7 16H31" />
              </svg>
            </button>
          </div>
        </nav>
      </header>
      <dialog data-lenis-prevent ref={menu}>
        <button
          className="close"
          aria-label="Close menu"
          onClick={() => menu.current?.close()}
        >
          <X />
        </button>
        <div className="split">
          <div>
            {links.slice(0, 11).map(([k, v], i) => (
              <Link
                className="menuitem"
                key={k}
                onClick={() => menu.current?.close()}
                to={"/" + k}
              >
                <small>{String(i + 1).padStart(2, "0")}</small>
                {v}
              </Link>
            ))}
          </div>
          <div>
            <img
              src={event?.image || "/images/7.webp"}
              alt={event?.title || "JCAC"}
            />
            {event && (
              <Link onClick={() => menu.current?.close()} to={path(event)}>
                {event.title} ↗
              </Link>
            )}
            <p>Info@jcacmysuru.com · +91 78990 33303</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
function Site({ items }: { items: Item[] }) {
  const newsletter = useRef<HTMLDialogElement>(null);

  const { pathname } = useLocation(),
    key = pathname.slice(1),
    home = !key,
    group = (k: string) => items.filter((a) => a.kind === k),
    item = items.find((a) => path(a) === pathname);
  const events = group("events").sort(
    (a, b) => Date.parse(a.starts!) - Date.parse(b.starts!),
  );
  const setting = (key: string) =>
    group("settings").find((a) => a.slug === key)?.body;
  const email = setting("email") || "Info@jcacmysuru.com",
    phone = setting("phone") || "+91 78990 33303";
  const courses = group("courses"),
    photos = group("gallery"),
    about = group("pages");
  const [q, query] = useState(""),
    [term, set] = useState("");
  useEffect(() => {
    const t = setTimeout(() => set(q.toLowerCase()), 180);
    return () => clearTimeout(t);
  }, [q]);
  useEffect(() => {
    if (location.hash === "#enquire")
      requestAnimationFrame(() =>
        document.getElementById("enquire")?.scrollIntoView(),
      );
    else scrollTo(0, 0);
    document.title =
      (item?.title || nav[key] || (home ? "The Art of Heritage" : "JCAC")) +
      " — JCAC Mysuru";
    meta(
      edition ? "/demo-2" + pathname : pathname,
      item,
      items.find(
        (a) =>
          a.kind === "settings" &&
          a.slug === "seo-" + (key.replaceAll("/", "-") || "home"),
      )?.body,
    );
    if (reduced || !edition) return;
    const ctx = gsap.context(() => {
      gsap.from("h1>*", {
        y: 25,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
      });
      if (!home)
        gsap.utils.toArray<HTMLElement>("main h2,main figure").forEach((el) =>
          gsap.from(el, {
            clipPath: "inset(0 0 100% 0)",
            duration: 0.8,
            scrollTrigger: { trigger: el, start: "top 98%" },
          }),
        );
    });
    return () => {
      ctx.revert();
    };
  }, [pathname, item, home, items, key]);
  const directory = (data: Item[]) => <Directory items={data} />;
  const academy = (
    <>
      <div className="duo">
        <img loading="lazy" src="/images/50.webp" alt="Kathak" />
        <img loading="lazy" src="/images/49.webp" alt="Music" />
        <em>Move. Create. Express.</em>
      </div>
      <div className="buttons">
        {links.slice(13, 17).map(([u, v]) => (
          <Link className="btn" key={u} to={"/" + u}>
            {v} ↗
          </Link>
        ))}
      </div>
      {directory(courses)}
    </>
  );
  const results = [
    ...links
      .filter(([slug]) => slug !== "search")
      .filter(([slug]) => !items.some((a) => path(a) === "/" + slug))
      .map(([slug, title]) => ({
        slug,
        title,
        kind: "pages",
        image: "",
        body: "",
        category: "Navigation",
      })),
    ...items.filter(
      (a) => !["slides", "settings", "announcements"].includes(a.kind),
    ),
  ].filter((a) =>
    (a.title + " " + a.category + " " + a.body).toLowerCase().includes(term),
  );
  const programme = <Events items={events} mode={key} />;
  const gallery = <Gallery items={photos} initial={item} />;
  const spaces = <Spaces items={group("spaces")} />;
  const page =
    key === "search" ? (
      <>
        <input
          autoFocus
          placeholder="Search JCAC"
          aria-label="Search JCAC"
          value={q}
          onChange={(e) => query(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              document.querySelector<HTMLAnchorElement>("main a")?.focus();
            }
          }}
        />
        {!results.length && <p>No matches. Try music or Kathak.</p>}
        {!term && (
          <div className="flow buttons">
            {["academy", "gallery", "workshops", "spaces", "events"].map(
              (k) => (
                <Link key={k} to={"/" + k}>
                  {nav[k]} ↗
                </Link>
              ),
            )}
          </div>
        )}
        {term &&
          [...new Set(results.map((a) => a.kind))].map((k) => (
            <div key={k}>
              <h3>
                {k === "courses" ? "Academy" : k[0].toUpperCase() + k.slice(1)}
              </h3>
              {directory(results.filter((a) => a.kind === k))}
            </div>
          ))}
      </>
    ) : key.startsWith("gallery") && (item || key === "gallery") ? (
      gallery
    ) : item ? (
      <Detail a={item} items={items} />
    ) : ["events", "events/calendar", "events/past"].includes(key) ? (
      programme
    ) : key === "academy" ? (
      academy
    ) : key.startsWith("academy/") && nav[key] ? (
      directory(
        courses.filter((a) =>
          ["Faculty", "Class Schedule", a.category].includes(nav[key]),
        ),
      )
    ) : key === "spaces" ? (
      spaces
    ) : key === "visit" ? (
      <>
        <Visit />
        {programme}
      </>
    ) : ["contact", "volunteer"].includes(key) ? (
      <>
        <Visit />
        <Form kind={key} />
      </>
    ) : group(key).length &&
      ["workshops", "festivals", "exhibitions", "journal"].includes(key) ? (
      directory(group(key))
    ) : (
      <>
        <h2>404 · Page unavailable</h2>
        <Link to="/">Return home ↗</Link>
      </>
    );
  return (
    <>
      <Header
        announcement={group("announcements")[0]}
        home={home}
        event={events.find(active)}
      />
      <main key={key}>
        {home && edition ? (
          <Suspense fallback={<section>JCAC Mysuru</section>}>
            <Edition items={items} />
          </Suspense>
        ) : home ? (
          <Heritage items={items} />
        ) : !edition ? (
          <div className="museum-pages">
            <PublicPages
              route={key}
              items={items}
              item={item}
              events={events}
              fallback={page}
            />
          </div>
        ) : (
          <section className="inner">
            <small>JCAC / Mysuru</small>
            <h1>{item?.title || nav[key] || key}</h1>
            {page}
          </section>
        )}
      </main>

      {!edition ? (
        <HeritageFooter items={items} />
      ) : (
        <footer className="compact">
          <div className="footer-main">
            <div className="identity">
              <Logo />
              <span>
                Jagannatha Centre for Art & Culture
                <br />
                Mysuru, Karnataka
              </span>
            </div>
            <div className="foot-links">
              <Link to="/about">Our story</Link>
              <Link to="/events/calendar">Event calendar</Link>
              <Link to="/festivals">Festivals</Link>
              <Link to="/exhibitions">Exhibitions</Link>
              {group("journal").length > 0 && (
                <Link to="/journal">Journal</Link>
              )}
            </div>
            <div className="foot-links">
              <Link to="/visit">Plan your visit</Link>
              <Link to="/contact">Contact us</Link>
              <Link to="/volunteer">Volunteer</Link>
              <button onClick={() => newsletter.current?.showModal()}>
                Newsletter ↗
              </button>
            </div>
            <div className="foot-links">
              <a href={"mailto:" + email}>{email}</a>
              <a href={"tel:" + phone}>{phone}</a>
              <a href="https://www.instagram.com/jcacmysuru/">Instagram ↗</a>
              <a href="https://www.facebook.com/p/Jagannatha-Center-For-Art-Culture-61577460962010/">
                Facebook ↗
              </a>
            </div>
          </div>
          <div className="fineprint">
            <span>
              © JCAC Mysuru{!db && " · Local preview · submissions offline"}
            </span>
            {about
              .filter((a) =>
                ["privacy-policy", "terms-and-conditions"].includes(a.slug),
              )
              .map((a) => (
                <Link key={a.slug} to={path(a)}>
                  {a.title}
                </Link>
              ))}
            <button aria-label="Back to top" onClick={() => scrollTo(0, 0)}>
              <ArrowUp size={18} />
            </button>
          </div>
          <dialog
            className="subscribe"
            ref={newsletter}
            aria-label="Newsletter"
          >
            <button
              className="close"
              aria-label="Close newsletter"
              onClick={() => newsletter.current?.close()}
            >
              <X />
            </button>
            <Form kind="newsletter" />
          </dialog>
        </footer>
      )}
    </>
  );
}
function App() {
  const { data, error } = useQuery({
    queryKey: ["content"],
    queryFn: fetchItems,
    staleTime: 60000,
    refetchInterval: 60000,
  });
  return location.pathname === "/admin" ? (
    <Suspense fallback="Loading">
      <Admin />
    </Suspense>
  ) : data ? (
    <Suspense fallback={<section>Loading JCAC…</section>}>
      <Site items={data} />
    </Suspense>
  ) : (
    <section>{error ? error.message : "Loading JCAC…"}</section>
  );
}
createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={new QueryClient()}>
    <BrowserRouter basename={edition ? "/demo-2" : "/"}>
      <App />
    </BrowserRouter>
  </QueryClientProvider>,
);
