import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { admissionsUrl, cyberProgramUrl, programBranches, programFacts } from './data/cyberProgram.js';
import './about.css';

function BranchPaths() {
  return (
    <svg className="about-branches" viewBox="0 0 1672 941" aria-hidden="true" focusable="false">
      <g className="about-branch-paths about-branch-study">
        <path pathLength="1" d="M464 552C509 495 478 474 448 455S425 366 461 345" />
        <path pathLength="1" d="M464 552C513 492 528 479 566 462S702 420 825 453" />
        <path pathLength="1" d="M464 552C548 499 635 454 779 483" />
        <circle cx="461" cy="345" r="4" />
        <circle cx="566" cy="462" r="4" />
        <circle cx="825" cy="453" r="3" />
      </g>
      <g className="about-branch-paths about-branch-skills">
        <path pathLength="1" d="M1207 578C1132 551 1067 539 1046 508S1097 455 1240 393" />
        <path pathLength="1" d="M1240 393C1337 366 1319 259 1457 214" />
        <path pathLength="1" d="M1207 578C1078 543 987 538 840 481" />
        <circle cx="1240" cy="393" r="4" />
        <circle cx="1457" cy="214" r="4" />
        <circle cx="840" cy="481" r="3" />
      </g>
    </svg>
  );
}

function AboutScene({ setSelection, selection }) {
  const [preview, setPreview] = useState(null);

  return (
    <section className="about-scene" aria-labelledby="about-title" data-active={preview ?? selection ?? undefined}>
      <div className="about-art">
        <img src={import.meta.env.BASE_URL + 'cyber-about-field.webp'}
          alt="Двое студентов с ноутбуками на траве. От ноутбуков расходятся световые ветви."
          width="1672" height="941" fetchPriority="high" />
        <div className="about-halo about-halo-study" aria-hidden="true" />
        <div className="about-halo about-halo-skills" aria-hidden="true" />
        <BranchPaths />
        {programBranches.map(({ id, title }) => (
          <button key={id} className={`about-hotspot about-hotspot-${id}`} type="button"
            aria-pressed={selection === id} aria-controls={`about-topics-${id}`}
            onPointerEnter={(event) => { if (event.pointerType !== 'touch') setPreview(id); }}
            onPointerLeave={() => setPreview(null)}
            onFocus={(event) => { if (event.currentTarget.matches(':focus-visible')) setPreview(id); }}
            onBlur={() => setPreview(null)}
            onClick={() => setSelection(selection === id ? null : id)}>
            <span>{title}<span aria-hidden="true">{selection === id ? '−' : '+'}</span></span>
          </button>
        ))}
      </div>
      <div className="about-heading">
        <p className="about-eyebrow">О направлении</p>
        <h1 id="about-title">Кибербезопасность</h1>
        <p className="about-deck">Изучай защиту сетей и данных, анализируй угрозы и разбирай инциденты в лаборатории колледжа.</p>
        <dl className="about-facts">
          {programFacts.map(({ label, value }) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function ProgramTopics({ branch, highlighted }) {
  return (
    <section className="about-topic-group" id={`about-topics-${branch.id}`}
      aria-labelledby={`about-heading-${branch.id}`} data-highlighted={highlighted} data-reveal>
      <h2 id={`about-heading-${branch.id}`}>{branch.title}</h2>
      <ul>
        {branch.topics.map(({ title, text }) => (
          <li key={title}><h3>{title}</h3><p>{text}</p></li>
        ))}
      </ul>
    </section>
  );
}

export default function AboutProgram() {
  const [selection, setSelection] = useState(null);

  return (
    <>
      <AboutScene selection={selection} setSelection={setSelection} />
      <div className="about-details">
        <div className="about-topic-grid">
          {programBranches.map((branch) => (
            <ProgramTopics key={branch.id} branch={branch} highlighted={selection === branch.id} />
          ))}
        </div>
        <div className="about-actions" data-reveal>
          <Link className="primary" to="/#curriculum">Учебный план <span aria-hidden="true">↘</span></Link>
          <a className="text-link" href={admissionsUrl}>Подать заявку</a>
          <a className="about-source" href={cyberProgramUrl}>Программа на сайте колледжа <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </>
  );
}
