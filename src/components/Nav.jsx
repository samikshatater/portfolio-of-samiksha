import { useState } from "react";
import { profile } from "../data.js";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <a href="#top" className="nav-mark" aria-label="Back to top">
        {profile.name.split(" ").map((w) => w[0]).join("")}
      </a>

      <button
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="nav-links"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "Close" : "Menu"}
      </button>

      <nav id="nav-links" className={`nav-links ${open ? "open" : ""}`}>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a className="nav-cta" href={profile.resume} target="_blank" rel="noreferrer">
          Resume
        </a>
      </nav>
    </header>
  );
}
