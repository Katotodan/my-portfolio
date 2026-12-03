import type { CSSProperties } from 'react';
import "./cycle.css"

const steps = [
  { icon: '📖', title: 'Learn', text: 'Read docs, study codebases, pick up new tools.' },
  { icon: '🛠️', title: 'Contribute', text: 'Open issues, Build features, open pull requests.' },
  { icon: '🔍', title: 'Review', text: 'Review PRs, Get feedback, refine what I shipped.' },
];

export default function Cycle() {
  return (
    <section id="cycle" className="cycle">
      <div className="wrap animation-container">
        <h2 className="cycle-title">How I grow</h2>
        <p className="cycle-sub">A loop I keep running.</p>

        <ol className="cycle-track">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="cycle-step"
              style={{ '--i': i } as CSSProperties}
            >
              <span className="cycle-num">{i + 1}</span>
              <span className="cycle-icon" aria-hidden="true">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="cycle-return" aria-hidden="true">
          <svg viewBox="0 0 300 40" preserveAspectRatio="none">
            <path d="M250 0 V24 Q250 34 240 34 H60 Q50 34 50 24 V2" />
          </svg>
          <span className="cycle-arrow">▲</span>
          <span className="cycle-repeat">↻ repeat</span>
        </div>
      </div>
    </section>
  );
}