import { lazy, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { active, path, type Item } from "./data";
import { Founder, Jump, Picture, Workshops, Pair } from "./Showcases";
import { Detail, Form, Visit, Gallery, Events, Directory } from "./sections";
const Academy = lazy(() => import("./Academy"));
function Title({
  label,
  title,
  accent,
  body,
}: {
  label: string;
  title: string;
  accent: string;
  body?: string;
}) {
  return (
    <div className="folio page-title">
      <small>JCAC　/　{label}</small>
      <h1>
        {title} <em>{accent}</em>
      </h1>
      {body && <p>{body}</p>}
    </div>
  );
}
function Vision({ a }: { a: Item }) {
  const [one, ...rest] = a.body.split(/(?<=\.) /);
  return (
    <section className="folio mission">
      <div>
        <h2>Vision</h2>
        <p>{one}</p>
      </div>
      <div>
        <h2>Mission</h2>
        <p>{rest.join(" ")}</p>
      </div>
    </section>
  );
}
function SpacesBook({ list }: { list: Item[] }) {
  return (
    <>
      {list.map((a, i) => (
        <section className={"folio portfolio " + a.slug} key={a.slug}>
          <Link to={path(a)}>
            <Picture a={a} />
          </Link>
          <div>
            <small>
              0{i + 1}　/　{a.category}
            </small>
            <h2>{a.title}</h2>
            <p>{a.body}</p>
            <Jump to={path(a)}>Explore & enquire</Jump>
          </div>
        </section>
      ))}
    </>
  );
}
function Focus({ a, items }: { a: Item; items: Item[] }) {
  const festival = a.kind === "festivals";
  const photos = items.filter(
    (b) => b.kind === "gallery" && b.image === a.image,
  );
  return (
    <section className={"folio exhibit " + (festival ? "fest" : "art")}>
      <small>{a.category}</small>
      <h1>
        {festival ? a.title.toUpperCase() : a.title}{" "}
        <em>
          {a.slug === "uttarayana"
            ? "2026"
            : a.slug === "temple-of-light"
              ? "By Peter Rich"
              : ""}
        </em>
      </h1>
      <p>{a.body}</p>
      {photos.length ? <Gallery items={photos} /> : <Picture a={a} />}
      <Jump to={festival ? "/events/past" : "/gallery"}>
        {festival ? "Past events" : "Exhibition archive"}
      </Jump>
    </section>
  );
}
export default function PublicPages({
  route,
  items,
  item,
  events,
  fallback,
}: {
  route: string;
  items: Item[];
  item?: Item;
  events: Item[];
  fallback: ReactNode;
}) {
  const group = (kind: string) => items.filter((a) => a.kind === kind);
  const vision = items.find((a) => a.slug === "about/vision");
  const photos = group("gallery");
  if (route === "about" && item)
    return (
      <>
        <section className="folio side-by-side story-lead">
          <div>
            <small>Our story</small>
            <h1>
              Rooted in Tradition.
              <br />
              <em>Inspired by Tomorrow.</em>
            </h1>
            <p>{item.body}</p>
          </div>
          <Picture a={item} />
        </section>
        <Founder items={items} />
        {vision && <Vision a={vision} />}
        <section className="folio identity-piece">
          <small>Cultural identity</small>
          <h2>
            Explore <em>JCAC.</em>
          </h2>
          <div className="flow">
            <Jump to="/academy">Dance & music</Jump>
            <Jump to="/workshops">Workshops</Jump>
            <Jump to="/gallery">Living archive</Jump>
          </div>
        </section>
      </>
    );
  if (route === "about/founder" && item)
    return <Founder items={items} detail />;
  if (route === "about/vision" && vision)
    return (
      <>
        <Title label="About" title="Vision &" accent="Mission." />
        <Vision a={vision} />
        <section className="folio">
          <img
            className="panorama"
            src={vision.image}
            alt="Community performance at JCAC"
          />
          <Jump to="/about">Our story</Jump>
        </section>
      </>
    );
  if (
    route === "academy" ||
    ["dance", "music", "faculty", "fees", "schedule"].some(
      (k) => route === "academy/" + k,
    )
  )
    return <Academy list={group("courses")} mode={route.split("/")[1] || ""} />;
  if (["events", "events/calendar", "events/past"].includes(route))
    return (
      <>
        <Title
          label="What’s on"
          title={
            route === "events"
              ? "Culture in"
              : route.endsWith("past")
                ? "Past"
                : "Event"
          }
          accent={
            route === "events"
              ? "Motion."
              : route.endsWith("past")
                ? "Events."
                : "Calendar."
          }
          body="Discover performances, exhibitions, workshops and cultural experiences at JCAC."
        />
        {route === "events" && !events.some(active) && (
          <div className="archive-feature">
            <img src="/images/44.webp" alt="Kala Saptami at the amphitheatre" />
            <Link to="/events/past">Explore past performances ↗</Link>
          </div>
        )}
        <section className="folio listings">
          <Events items={events} mode={route} />
        </section>
      </>
    );
  if (route === "gallery" || item?.kind === "gallery")
    return (
      <>
        <Title
          label="Gallery"
          title="The Living"
          accent="Archive."
          body="Moments of art, culture and creativity."
        />
        <section className="folio listings archive-gallery">
          <Gallery items={photos} initial={item} />
        </section>
      </>
    );
  if (route === "spaces")
    return (
      <>
        <Title
          label="Portfolio"
          title="Spaces Designed"
          accent="for Expression."
        />
        <SpacesBook list={group("spaces")} />
      </>
    );
  if (route === "workshops")
    return (
      <>
        <Title label="Workshops" title="Discover. Create." accent="Express." />
        <Workshops items={items} full />
      </>
    );
  if (route === "festivals" || route === "exhibitions")
    return (
      <>
        <Title
          label="Archives"
          title={route === "festivals" ? "Signature" : "Art"}
          accent={route === "festivals" ? "Festivals." : "Exhibitions."}
        />
        <Pair items={group(route)} />
      </>
    );
  if (item && ["festivals", "exhibitions"].includes(item.kind))
    return <Focus a={item} items={items} />;
  if (item && ["privacy-policy", "terms-and-conditions"].includes(route))
    return (
      <article className="folio reading">
        <small>JCAC Mysuru</small>
        <h1>{item.title}</h1>
        <p>{item.body}</p>
        <Jump to="/contact">Contact JCAC</Jump>
      </article>
    );
  if (item?.kind === "spaces") {
    const extra: Record<string, number[]> = {
      "vedika-auditorium": [14],
      amphitheatre: [20],
    };
    const shots = [
      item,
      ...(extra[item.slug] || []).map((n) => ({
        ...item,
        image: "/images/" + n + ".webp",
        slug: item.slug + n,
      })),
    ];
    return (
      <>
        <Title
          label="Our spaces"
          title={item.title}
          accent=""
          body={item.body}
        />
        <section className={"folio exhibit space-view " + item.slug}>
          <Gallery items={shots} />
        </section>
        <section id="enquire" className="folio side-by-side">
          <div>
            <small>Venue enquiries</small>
            <h2>{item.title}</h2>
            <p>{item.body}</p>
            <Jump to="/visit">Plan your visit</Jump>
          </div>
          <Form kind="spaces" a={item} />
        </section>
        <section className="folio">
          <h2>Other spaces</h2>
          <Directory items={group("spaces").filter((a) => a !== item)} />
        </section>
      </>
    );
  }
  if (item)
    return (
      <section className={"folio record " + item.kind}>
        <small>JCAC　/　{item.category || item.kind}</small>
        <h1>{item.title}</h1>
        <Detail a={item} items={items} />
      </section>
    );
  if (route === "visit")
    return (
      <>
        <Title label="Visit" title="Your Journey" accent="Begins Here." />
        <img
          className="panorama"
          src="/images/12.webp"
          alt="Courtyard at JCAC"
        />
        <section className="folio">
          <Visit />
          <div className="flow">
            <Jump to="/contact">Contact JCAC</Jump>
            <Jump to="/events">Explore what’s on</Jump>
          </div>
          {events.some(active) && (
            <Directory items={events.filter(active).slice(0, 2)} />
          )}
        </section>
      </>
    );
  if (route === "contact")
    return (
      <section className="folio side-by-side contact-piece">
        <div>
          <small>Contact us</small>
          <h1>
            Let’s <em>Connect.</em>
          </h1>
          <Visit compact />
          <div className="flow">
            <Jump to="/visit">Plan your visit</Jump>
            <a href="https://www.instagram.com/jcacmysuru/">Instagram ↗</a>
            <a href="https://www.facebook.com/p/Jagannatha-Center-For-Art-Culture-61577460962010/">
              Facebook ↗
            </a>
          </div>
        </div>
        <Form kind="contact" />
      </section>
    );
  if (route === "volunteer")
    return (
      <>
        <Title
          label="Community"
          title="Art Belongs"
          accent="to Everyone."
          body="Join the JCAC community in Mysuru. Tell us how you’d like to volunteer and when you’re available."
        />
        <section className="folio side-by-side volunteering">
          <img src="/images/38.webp" alt="Workshop at JCAC" />
          <Form kind="volunteer" />
        </section>
        <section className="folio side-by-side">
          <div>
            <h2>Stay connected.</h2>
            <Jump to="/workshops">Explore workshops</Jump>
          </div>
          <Form kind="newsletter" />
        </section>
      </>
    );
  if (route === "search")
    return (
      <>
        <Title label="Search" title="What Are You" accent="Looking For?" />
        <section
          className="folio listings find"
          onKeyDown={(e) => {
            if (!(e.target instanceof HTMLAnchorElement)) return;
            const anchors = [...e.currentTarget.querySelectorAll("a")];
            const n = anchors.indexOf(e.target);
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              if (n === 0 && e.key === "ArrowUp")
                e.currentTarget.querySelector("input")?.focus();
              else anchors[n + (e.key === "ArrowDown" ? 1 : -1)]?.focus();
            }
          }}
        >
          {fallback}
        </section>
      </>
    );
  return <section className="folio">{fallback}</section>;
}
