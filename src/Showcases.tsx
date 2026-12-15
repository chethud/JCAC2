import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { path, when, type Item } from "./data";

export function Jump({ to, children }: { to: string; children: string }) {
  return (
    <Link className="jump" to={to}>
      {children}
      <ArrowUpRight size={17} />
    </Link>
  );
}
export function Picture({ a }: { a: Item }) {
  return (
    <img
      alt={a.title}
      src={a.image}
      loading="lazy"
      srcSet={
        /^\/images\/\d+\.webp$/.test(a.image)
          ? a.image.replace("/images/", "/images/s") +
            " 740w, " +
            a.image +
            " 1920w"
          : undefined
      }
      sizes="(max-width:700px) 100vw, 50vw"
    />
  );
}
export function Founder({
  items,
  detail = false,
}: {
  items: Item[];
  detail?: boolean;
}) {
  const a = items.find((a) => a.slug === "about/founder");
  if (!a) return null;
  return (
    <section className="folio founder-piece">
      <Picture a={a} />
      <div>
        <small>The vision behind JCAC</small>
        {detail ? (
          <h1>{a.title}</h1>
        ) : (
          <h2>
            A Vision.
            <br />
            <em>A Living Legacy.</em>
          </h2>
        )}
        <blockquote>{a.body}</blockquote>
        {!detail && <strong>{a.title}</strong>}
        <p>{a.category}</p>
        {detail ? (
          <Jump to="/about/vision">Vision and mission</Jump>
        ) : (
          <Jump to={path(a)}>Read the Founder’s Message</Jump>
        )}
      </div>
    </section>
  );
}
export function Architecture({ items }: { items: Item[] }) {
  const [n, go] = useState(0);
  const list = items.filter((a) => a.kind === "spaces");
  const a = list[n] || list[0];
  if (!a) return null;
  return (
    <section className="folio architecture-piece">
      <div className="title-line">
        <div>
          <small>Spaces for expression</small>
          <h2>
            Architecture <em>Meets Art.</em>
          </h2>
        </div>
        <Jump to="/spaces">Our spaces</Jump>
      </div>
      <div
        className="architecture-stage"
        aria-label="Featured spaces"
        aria-roledescription="carousel"
        role="region"
      >
        {list.map((b) => (
          <div className="room-frame" key={b.slug} aria-hidden={a !== b}>
            <Picture a={b} />
          </div>
        ))}
        <div className="room-note" aria-live="polite">
          <small>0{n + 1} / Our spaces</small>
          <h3>{a.title}</h3>
          <p>{a.body}</p>
          <div className="flow">
            <Jump to={path(a)}>Explore space</Jump>
            <Jump to={path(a) + "#enquire"}>Enquire</Jump>
          </div>
          <div className="stepper">
            <button
              aria-label="Previous space"
              onClick={() => go((n + list.length - 1) % list.length)}
            >
              <ArrowLeft />
            </button>
            <progress value={n + 1} max={list.length} />
            <span>
              {n + 1} / {list.length}
            </span>
            <button
              aria-label="Next space"
              onClick={() => go((n + 1) % list.length)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Workshops({
  items,
  full = false,
}: {
  items: Item[];
  full?: boolean;
}) {
  const list = items
    .filter((a) => a.kind === "workshops")
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  return (
    <section className="folio atelier">
      {!full && (
        <div className="title-line">
          <div>
            <small>Creative learning</small>
            <h2>
              Curiosity. Creativity. <em>Connection.</em>
            </h2>
          </div>
          <Jump to="/workshops">Explore all workshops</Jump>
        </div>
      )}
      {[false, true].map((archive) => {
        const entries = (full ? list : list.slice(0, 3)).filter(
          (a) => (a.category === "Workshop archive") === archive,
        );
        return entries.length ? (
          <div
            key={String(archive)}
            className={full ? "atelier-full" : "atelier-sample"}
          >
            {entries.map((a, i) => (
              <Link to={path(a)} key={a.slug}>
                <figure>
                  <Picture a={a} />
                </figure>
                <div>
                  <small>
                    0{i + 1} / {archive ? "Past workshop" : a.category}{" "}
                    {when(a)}
                  </small>
                  <h3>{a.title}</h3>
                  {full && <p>{a.body}</p>}
                  <span className="jump">
                    Discover workshop <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : null;
      })}
    </section>
  );
}
export function Pair({ items }: { items: Item[] }) {
  return (
    <section className="folio pair">
      <small>Celebrating culture</small>
      <h2>
        Traditions. <em>Reimagined.</em>
      </h2>
      <div>
        {["festivals", "exhibitions"]
          .map((k) => items.find((a) => a.kind === k))
          .map(
            (a) =>
              a && (
                <article key={a.slug}>
                  <figure>
                    <Picture a={a} />
                  </figure>
                  <div>
                    <small>{a.category}</small>
                    <h3>
                      {a.title}
                      {a.slug === "uttarayana" ? " 2026" : ""}
                    </h3>
                    <p>{a.body}</p>
                    <Jump to={path(a)}>Explore</Jump>
                  </div>
                </article>
              ),
          )}
      </div>
    </section>
  );
}
export function Archive({ items }: { items: Item[] }) {
  const list = items.filter((a) => a.kind === "gallery");
  const picks = [0, 7, 11, 9, 17, 18].map((i) => list[i]).filter(Boolean);
  return (
    <section className="folio archive-piece">
      <div className="title-line">
        <div>
          <small>The living archive</small>
          <h2>
            Every Moment. <em>A Work of Art.</em>
          </h2>
        </div>
        <Jump to="/gallery">Explore the gallery</Jump>
      </div>
      <div className="photo-wall">
        {picks.map((a) => (
          <Link key={a.slug} to={path(a)}>
            <Picture a={a} />
            <span>{a.title} ↗</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
export function Invitation() {
  return (
    <section className="folio join-piece">
      <div>
        <h2>
          Art Belongs
          <br />
          <em>to Everyone.</em>
        </h2>
        <p>Help welcome artists, students and audiences to JCAC.</p>
        <Jump to="/volunteer">Become a volunteer</Jump>
      </div>
      <img
        src="/images/41.webp"
        alt="Children’s theatre workshop"
        loading="lazy"
      />
      <div>
        <h2>
          Your Journey
          <br />
          <em>Begins Here.</em>
        </h2>
        <p>Find the centre in Vijayanagar, Mysuru, and plan your day.</p>
        <Jump to="/visit">Plan your visit</Jump>
      </div>
    </section>
  );
}
