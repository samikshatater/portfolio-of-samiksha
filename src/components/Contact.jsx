import { useState } from "react";
import { profile } from "../data.js";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <h2 className="contact-title">Let's build something.</h2>
        <p className="contact-text">
          I'm looking for web development internships and student projects. The quickest way to reach me is email.
        </p>

        <div className="contact-email">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <button onClick={copyEmail} className="copy-btn">
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        <ul className="contact-links">
          <li><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={profile.leetcode} target="_blank" rel="noreferrer">LeetCode</a></li>
          <li><a href={profile.resume} target="_blank" rel="noreferrer">Resume (PDF)</a></li>
        </ul>
      </div>
      <footer className="footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React and Vite</span>
      </footer>
    </section>
  );
}
