import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  MapPin,
} from "lucide-react";
import { active, when, path, type Item } from "./data";
import { Form, Gallery } from "./sections";
import "./edition.css";

const features = [
  ["Dance", "Aaroha Kathak class", "academy/dance", 50],
  ["Music", "Music in the amphitheatre", "academy/music", 36],
  ["Theatre", "Children’s theatre workshop", "gallery", 41],
  ["Visual arts", "Pichwai painting workshop", "exhibitions", 52],
  ["Workshops", "Creative learning with Bram Studio", "workshops", 38],
] as const;
function Petal() {
  return (
    <svg
      className="petal"
      viewBox="-102 -102 204 204"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth=".65"
    >
      {Array.from({ length: 16 }, (_, i) => (
        <path
          key={i}
          transform={"rotate(" + i * 22.5 + ")"}
          d="M0 0 Q-34 -55 0 -100 Q34 -55 0 0 M0 -10 Q-18 -60 0 -92 Q18 -60 0 -10"
        />
      ))}
    </svg>
  );
}
function More({ to, children }: { to: string; children: string }) {
  return (
    <Link className="more" to={to}>
      {children}
      <ArrowUpRight size={17} />
    </Link>
  );
}
export default function Edition({ items }: { items: Item[] }) {
  const [slide, choose] = useState(0),
    [course, pick] = useState(0),
    [space, show] = useState(0);
  const group = (kind: string) => items.filter((a) => a.kind === kind);
  const story = items.find((a) => a.slug === "about"),
    founder = items.find((a) => a.slug === "about/founder");
  const events = group("events").sort(
    (a, b) => Date.parse(a.starts!) - Date.parse(b.starts!),
  );
  const next = events.filter(active),
    past = events.filter((a) => !active(a)).reverse();
  const courses = group("courses"),
    venues = group("spaces"),
    selected = courses[course] || courses[0],
    venue = venues[space] || venues[0];
  const [label, caption, route, img] = features[slide];
  const workshops = group("workshops");
  const gallery = group("gallery");
  const photos = [1, 8, 9, 14, 16, 18].map((i) => gallery[i]).filter(Boolean);
  return (
    <div className="museum">
      <section className="cover">
        <div className="prologue">
          <small>
            <Petal />
            Where tradition meets creativity
          </small>
          <h1>
            <span>Celebrating Art.</span>
            <em>Preserving Culture.</em>
          </h1>
          <p>
            Discover a vibrant space for artistic expression, cultural
            experiences and creative learning in Mysuru.
          </p>
          <div className="museum-actions">
            <Link className="ticket" to="/events">
              Explore events <ArrowUpRight size={19} />
            </Link>
            <More to="/about">Discover JCAC</More>
          </div>
          <div className="reel">
            <button
              aria-label="Previous feature"
              onClick={() => choose((slide + 4) % 5)}
            >
              <ArrowLeft />
            </button>
            <span>0{slide + 1}</span>
            <i
              style={{
                background:
                  "linear-gradient(to right,var(--accent) " +
                  (slide + 1) * 20 +
                  "%,var(--line) 0)",
              }}
            />
            05
            <button
              aria-label="Next feature"
              onClick={() => choose((slide + 1) % 5)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
        <div className="hero-art">
          <Petal />
          <Link to={"/" + route}>
            <img
              key={img}
              src={"/images/" + img + ".webp"}
              fetchPriority="high"
              alt={caption}
            />
          </Link>
          <div aria-live="polite">
            <span>{label}</span>　/　{caption}
          </div>
        </div>
      </section>
      <div className="arts-band">
        {features.map(([title, , to]) => (
          <Link key={to} to={"/" + to}>
            <Petal />
            {title}
          </Link>
        ))}
      </div>
      {story && (
        <section className="story-book">
          <div className="building">
            <img
              loading="lazy"
              src={story.image}
              alt="JCAC entrance in Mysuru"
            />
            <img
              loading="lazy"
              src="/images/s22.webp"
              alt="Sculpture at JCAC"
            />
          </div>
          <div>
            <small>01　/　Our story</small>
            <h2>
              A Home for Art.
              <br />
              <em>A Space for Culture.</em>
            </h2>
            <p>{story.body}</p>
            <div className="museum-actions">
              <More to="/about">Our story</More>
              <More to="/about/vision">Vision & mission</More>
            </div>
          </div>
        </section>
      )}
      {founder && (
        <section className="dedication">
          <img src={founder.image} alt={founder.title} loading="lazy" />
          <div>
            <small>Founder’s message</small>
            <blockquote>{founder.body}</blockquote>
            <strong>{founder.title}</strong>
            <p>{founder.category}</p>
            <More to={path(founder)}>Read the dedication</More>
          </div>
          <Petal />
        </section>
      )}
      <section className="agenda">
        <div>
          <small>02　/　What’s on</small>
          <h2>
            Upcoming <em>events</em>
          </h2>
        </div>
        <div>
          {next.length ? (
            next.slice(0, 3).map((a) => (
              <More key={a.slug} to={path(a)}>
                {a.title + " · " + when(a)}
              </More>
            ))
          ) : (
            <p>More cultural experiences coming soon.</p>
          )}
          <div className="museum-actions">
            <Link to="/events/calendar" className="ticket">
              <CalendarDays size={18} /> Event calendar
            </Link>
            <More to="/events">All events</More>
          </div>
        </div>
      </section>
      {selected && (
        <section className="school">
          <small>03　/　Aaroha Academy</small>
          <h2>
            Every artistic journey <em>begins here.</em>
          </h2>
          <div className="school-grid">
            <div className="syllabus">
              {courses.map((a, i) => (
                <button
                  key={a.slug}
                  aria-pressed={a === selected}
                  onClick={() => pick(i)}
                >
                  <span>0{i + 1}</span>
                  {a.title}
                  <ArrowUpRight size={18} />
                </button>
              ))}
            </div>
            <div
              className="course-focus"
              key={selected.slug}
              aria-live="polite"
            >
              <img
                loading="lazy"
                src={
                  selected.category === "Dance"
                    ? "/images/47.webp"
                    : "/images/36.webp"
                }
                alt={selected.category + " at JCAC"}
              />
              <h3>{selected.title}</h3>
              <p>{selected.body}</p>
              <More to={path(selected)}>Explore course</More>
            </div>
          </div>
          <div className="museum-actions">
            <More to="/academy">All classes</More>
            <More to="/academy/faculty">Meet our faculty</More>
            <More to="/academy/schedule">Weekly schedule</More>
          </div>
        </section>
      )}
      {venue && (
        <section className="rooms">
          <div className="section-cap">
            <div>
              <small>04　/　Our spaces</small>
              <h2>
                At the <em>centre</em>
              </h2>
            </div>
            <More to="/spaces">All spaces</More>
          </div>
          <Link to={path(venue)}>
            <img
              key={venue.slug}
              src={venue.image}
              alt={venue.title}
              loading="lazy"
            />
          </Link>
          <div className="space-copy">
            <div aria-live="polite">
              <h3>{venue.title}</h3>
              <p>{venue.body}</p>
              <More to={path(venue)}>Explore space</More>
            </div>
            <div className="reel">
              <button
                aria-label="Previous venue"
                onClick={() =>
                  show((space + venues.length - 1) % venues.length)
                }
              >
                <ArrowLeft />
              </button>
              0{space + 1} / 0{venues.length}
              <button
                aria-label="Next venue"
                onClick={() => show((space + 1) % venues.length)}
              >
                <ArrowRight />
              </button>
            </div>
          </div>
        </section>
      )}
      {!!workshops.length && (
        <section className="studio">
          <div className="section-cap">
            <div>
              <small>05　/　Experiences</small>
              <h2>
                In the <em>workshop</em>
              </h2>
            </div>
            <More to="/workshops">All workshops</More>
          </div>
          <div className="workshop-grid">
            {workshops.map((a) => (
              <Link key={a.slug} to={path(a)}>
                <figure>
                  <img loading="lazy" src={a.image} alt="" />
                </figure>
                <h3>
                  {a.title} <ArrowUpRight size={18} />
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}
      <section className="festival-duo">
        {[...group("festivals"), ...group("exhibitions")].map((a) => (
          <article key={a.slug}>
            <small>
              {a.kind === "festivals"
                ? "06　/　Signature festivals"
                : "07　/　Art exhibitions"}
            </small>
            <Link to={path(a)}>
              <figure>
                <img loading="lazy" src={a.image} alt={a.title} />
              </figure>
            </Link>
            <h2>{a.title}</h2>
            <p>{a.body}</p>
            <More to={path(a)}>View details</More>
          </article>
        ))}
      </section>
      {!!photos.length && (
        <section className="photo-book">
          <div className="section-cap">
            <div>
              <small>08　/　Photo journal</small>
              <h2>
                Inside <em>JCAC</em>
              </h2>
            </div>
            <More to="/gallery">Full gallery</More>
          </div>
          <Gallery items={photos} />
        </section>
      )}
      {!!past.length && (
        <section className="past-programme">
          <div className="section-cap">
            <div>
              <small>09　/　Cultural programmes</small>
              <h2>
                Past <em>events</em>
              </h2>
            </div>
            <More to="/events/past">Event archive</More>
          </div>
          {past.slice(0, 4).map((a) => (
            <Link key={a.slug} to={path(a)}>
              <time>{when(a)}</time>
              <h3>{a.title}</h3>
              <small>{a.category}</small>
              <ArrowUpRight />
            </Link>
          ))}
        </section>
      )}
      <section className="community">
        <img
          loading="lazy"
          src="/images/41.webp"
          alt="Children’s workshop at JCAC"
        />
        <div>
          <small>10　/　Community</small>
          <h2>
            Be Part of Something <em>Creative.</em>
          </h2>
          <div className="museum-actions">
            <More to="/volunteer">Become a volunteer</More>
            <More to="/academy">Explore classes</More>
          </div>
        </div>
      </section>
      <section className="postscript">
        <div>
          <small>
            <MapPin size={16} /> Mysuru, Karnataka
          </small>
          <h2>
            Visit <em>JCAC</em>
          </h2>
          <p>
            Kannada Sahitya Parishad Road, Vijayanagar, diagonally opposite
            Oyster Bay Restaurant, Mysuru, Karnataka 570017
          </p>
          <div className="museum-actions">
            <More to="/visit">Plan your visit</More>
            <More to="/contact">Contact us</More>
          </div>
        </div>
        <div>
          <small>Cultural newsletter</small>
          <Form kind="newsletter" />
        </div>
      </section>
    </div>
  );
}
