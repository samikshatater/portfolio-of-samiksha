import { journey, achievements } from "../data.js";

export default function Journey() {
  return (
    <section className="section" id="journey">
      <h2 className="section-title">Journey</h2>
      <div className="journey">
        <ol className="timeline">
          {journey.map((j) => (
            <li key={j.title}>
              <span className="tl-year">{j.year}</span>
              <div>
                <h3>{j.title}</h3>
                <p>{j.detail}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="achievements">
          <h3 className="sub-title">Competitions and courses</h3>
          <ul>
            {achievements.map((a) => (
              <li key={a.title}>
                <strong>{a.title}</strong>
                <span>{a.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
