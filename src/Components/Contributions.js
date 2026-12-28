import React from "react";
import "./Contributions.css";

const changes = [
  {
    name: "Inbox Zero", number: 4866, repo: "elie222/inbox-zero", language: "TypeScript",
    text: "Kept readable newsletter text available to the AI when email templates use zero-size fonts for layout.",
  },
  {
    name: "Rakazo", number: 11098, repo: "elie222/rakazo", language: "TypeScript",
    text: "Added concise, normal and detailed AI replies. Teams can set a default and choose a different style for each bot.",
  },
  {
    name: "LiveKit", number: 5420, repo: "livekit/livekit", language: "Go",
    text: "Replaced a scan of every room with direct lookups for named rooms. Added benchmarks for 100, 1,000 and 10,000 rooms.",
  },
];

export default function Contributions({ compact = false }) {
  return (
    <section className={compact ? "oss oss-compact" : "oss"} aria-label="Open source">
      <h2>Open source</h2>
      <p>Submitted pull requests</p>
      <ul>
        {changes.map(({ name, number, repo, language, text }) => (
          <li key={repo}>
            <a href={`https://github.com/${repo}/pull/${number}`} target="_blank" rel="noreferrer">
              <strong>{name} #{number}</strong>
              {!compact && <span>{text}</span>}
              <small>{language} ↗</small>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
