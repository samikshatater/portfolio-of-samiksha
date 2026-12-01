import { profile } from "../data.js";
import KnightBoard from "./KnightBoard.jsx";

export default function Hero() {
  const [first, ...rest] = profile.name.split(" ");

  return (
    <section className="hero" id="top">
      <div className="hero-text">
        <p className="hero-role">{profile.role}</p>
        <h1 className="hero-name">
          <span>{first}</span>
          <span>{rest.join(" ")}</span>
        </h1>
        <p className="hero-intro">{profile.intro}</p>
        <div className="hero-actions">
          <a className="btn btn-solid" href="#work">See my work</a>
          <a className="btn btn-line" href={`mailto:${profile.email}`}>Email me</a>
        </div>
      </div>
      <KnightBoard />
    </section>
  );
}
