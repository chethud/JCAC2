import { useState } from "react";
import { Link } from "react-router-dom";
import { Jump, Picture } from "./Showcases";
import { path, type Item } from "./data";
import { Form } from "./sections";
const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
const pages = ["Overview", "Dance", "Music", "Faculty", "Fees", "Schedule"];
const parts = (a: Item) => a.body.split("\n");
function Dance({ list }: { list: Item[] }) {
  return (
    <section className="folio dances">
      <small>01 / Dance programmes</small>
      {list
        .filter((a) => a.category === "Dance")
        .reverse()
        .map((a) => (
          <article key={a.slug}>
            <Picture a={a} />
            <div>
              <h2>{a.title}</h2>
              <p>{a.body}</p>
              <Jump to={path(a)}>Explore & enquire</Jump>
            </div>
          </article>
        ))}
    </section>
  );
}
function Music({ list }: { list: Item[] }) {
  const [selected, set] = useState(0),
    music = list.filter((a) => a.category === "Music"),
    a = music[selected] || music[0];
  return a ? (
    <section className="folio music-piece">
      <small>02 / Voice & instruments</small>
      <h2>
        Music <em>programmes.</em>
      </h2>
      <div className="music-index">
        <div>
          {music.map((b, i) => (
            <button aria-pressed={b === a} key={b.slug} onClick={() => set(i)}>
              <small>0{i + 1}</small>
              {b.title}
            </button>
          ))}
        </div>
        <article aria-live="polite">
          <div>
            {music.map((b) => (
              <figure key={b.slug} aria-hidden={b !== a}>
                <Picture a={b} />
              </figure>
            ))}
          </div>
          <p>{a.body}</p>
          <Jump to={path(a)}>{"Explore " + a.title}</Jump>
        </article>
      </div>
    </section>
  ) : null;
}
function Information({ list, mode }: { list: Item[]; mode: string }) {
  const [filter, set] = useState("All");
  const entries = list.filter(
    (a) => filter === "All" || a.category === filter || a.slug === filter,
  );
  return (
    <section className="folio course-info">
      <small>Aaroha Academy / {mode}</small>
      {mode === "faculty" ? (
        <>
          <h2>
            The Artists <em>Behind the Art.</em>
          </h2>
          <div className="flow">
            {["All", "Dance", "Music"].map((c) => (
              <button
                key={c}
                aria-pressed={filter === c}
                onClick={() => set(c)}
              >
                {c === "All" ? "All faculty" : c}
              </button>
            ))}
          </div>
          <div className="teachers">
            {entries.map((a) => (
              <Link key={a.slug} to={path(a)}>
                <small>
                  {a.category} / {a.title}
                </small>
                <h3>{parts(a)[0]}</h3>View course ↗
              </Link>
            ))}
          </div>
        </>
      ) : mode === "fees" ? (
        <>
          <h2>
            Course <em>fees.</em>
          </h2>
          <table>
            <thead>
              <tr>
                <th>Course</th>
                <th>Monthly fee</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((a) => {
                const [price, info] = parts(a)[2]?.split(" monthly, ") || [];
                return (
                  <tr key={a.slug}>
                    <td>
                      <Link to={path(a)}>{a.title}</Link>
                    </td>
                    <td>{price || "Enquire"}</td>
                    <td>{info}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </>
      ) : (
        <>
          <h2>
            Weekly <em>schedule.</em>
          </h2>
          <label>
            Filter classes
            <select value={filter} onChange={(e) => set(e.target.value)}>
              {["All", "Dance", "Music"].map((t) => (
                <option key={t}>{t}</option>
              ))}
              {list.map((a) => (
                <option value={a.slug} key={a.slug}>
                  {a.title}
                </option>
              ))}
            </select>
          </label>
          <div className="week">
            {days.map((day) => (
              <div key={day}>
                <strong>{day}</strong>
                {entries
                  .filter((a) => parts(a)[1]?.includes(day))
                  .map((a) => (
                    <Link key={a.slug} to={path(a)}>
                      {a.title}
                      <span>
                        {parts(a)[1].split(" · ").slice(2).join(" · ")}
                      </span>
                    </Link>
                  ))}
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
export default function Academy({
  list,
  mode,
}: {
  list: Item[];
  mode: string;
}) {
  const [id, set] = useState(""),
    course = list.find((a) => a.slug === id) || list[0];
  return (
    <>
      <div className="academy-cover">
        <img
          src={mode === "music" ? "/images/36.webp" : "/images/50.webp"}
          alt="Aaroha Academy"
        />
        <div>
          <small>Aaroha Academy</small>
          <h1>
            {mode ? (
              pages.find((p) => p.toLowerCase() === mode)
            ) : (
              <>
                Nurturing the
                <br />
                <em>Artist Within.</em>
              </>
            )}
          </h1>
          {!mode && (
            <p>
              Explore weekly classes in classical dance, voice and instruments
              at JCAC Mysuru.
            </p>
          )}
        </div>
      </div>
      <div className="academy-nav">
        {pages.map((t, i) => (
          <Link
            key={t}
            aria-current={
              (mode || "overview") === t.toLowerCase() ? "page" : undefined
            }
            to={"/academy" + (i ? "/" + t.toLowerCase() : "")}
          >
            {t === "Schedule" ? "Weekly schedule" : t}
          </Link>
        ))}
      </div>
      {(!mode || mode === "dance") && <Dance list={list} />}
      {(!mode || mode === "music") && <Music list={list} />}
      {["faculty", "fees", "schedule"]
        .filter((k) => !mode || mode === k)
        .map((k) => (
          <Information key={k} list={list} mode={k} />
        ))}
      {course && (
        <section className="folio side-by-side">
          <div>
            <small>Admissions</small>
            <h2>
              Begin your <em>journey.</em>
            </h2>
            <label>
              Course
              <select value={course.slug} onChange={(e) => set(e.target.value)}>
                {list.map((a) => (
                  <option key={a.slug} value={a.slug}>
                    {a.title}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <Form key={course.slug} kind="courses" a={course} />
        </section>
      )}
    </>
  );
}
