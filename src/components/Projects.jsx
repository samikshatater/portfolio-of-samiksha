import { projects } from "../data.js";

export default function Projects() {
  const [featured, ...others] = projects;

  return (
    <section className="section" id="work">
      <h2 className="section-title">Work</h2>

      <article className="feature">
        <a className="feature-preview" href={featured.live} target="_blank" rel="noreferrer" aria-label={`Open ${featured.title} live`}>
          <MiniBoard />
        </a>
        <div className="feature-body">
          <h3>{featured.title}</h3>
          <p className="feature-summary">{featured.summary}</p>
          <ul className="feature-points">
            {featured.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <ul className="tags" aria-label="Built with">
            {featured.tech.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <div className="feature-links">
            <a className="btn btn-solid" href={featured.live} target="_blank" rel="noreferrer">Play it live</a>
            <a className="btn btn-line" href={featured.code} target="_blank" rel="noreferrer">View code</a>
          </div>
        </div>
      </article>

      {others.length > 0 && (
        <div className="project-list">
          {others.map((p) => (
            <article key={p.title} className="project">
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
              <div className="feature-links">
                {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live</a>}
                {p.code && <a href={p.code} target="_blank" rel="noreferrer">Code</a>}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

// A decorative board showing a mid-game position (pure CSS, no images)
function MiniBoard() {
  const position = {
    "0-4": "♚", "1-5": "♟", "1-6": "♟", "2-2": "♞", "3-4": "♟",
    "4-4": "♙", "4-2": "♗", "5-5": "♘", "6-3": "♙", "6-5": "♙", "7-4": "♔", "1-7": "♕",
  };
  return (
    <div className="mini" aria-hidden="true">
      {Array.from({ length: 64 }, (_, i) => {
        const r = Math.floor(i / 8), c = i % 8;
        const p = position[`${r}-${c}`];
        const white = p && "♔♕♖♗♘♙".includes(p);
        return (
          <span key={i} className={(r + c) % 2 ? "d" : "l"}>
            {p && <i className={white ? "w" : "b"}>{toSolid(p)}</i>}
          </span>
        );
      })}
    </div>
  );
}

function toSolid(p) {
  const map = { "♔": "♚", "♕": "♛", "♖": "♜", "♗": "♝", "♘": "♞", "♙": "♟" };
  return (map[p] || p) + "︎";
}
