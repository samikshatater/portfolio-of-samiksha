import { about, profile } from "../data.js";

export default function About() {
  return (
    <section className="section about" id="about">
      <h2 className="section-title">About</h2>
      <div className="about-body">
        {about.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <dl className="facts">
        <div><dt>Studying</dt><dd>B.Tech CSE (AI), 2025 to 2029</dd></div>
        <div><dt>Based in</dt><dd>{profile.location}</dd></div>
        <div><dt>Speaks</dt><dd>Hindi, English</dd></div>
        <div><dt>Open to</dt><dd>Web development internships</dd></div>
      </dl>
    </section>
  );
}
