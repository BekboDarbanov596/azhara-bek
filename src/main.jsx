import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Link, Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import AboutProgram from './AboutProgram.jsx';
import CyberSkills from './CyberSkills.jsx';
import { admissionsUrl as admissions, collegeUrl as college, cyberProgramUrl as program, programFacts } from './data/cyberProgram.js';
import './styles.css';

const semesters = [
  ['Основы', 'Сети и протоколы, Linux, основы криптографии и английский для IT.'],
  ['Защита систем', 'Сетевая безопасность, безопасность веб-приложений и управление рисками.'],
  ['Атака и защита', 'Этичный хакинг, мониторинг, реагирование на инциденты и форензика.'],
  ['Индустрия', 'Стажировка, дипломный проект и Demo Day.'],
];
function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        event.currentTarget.querySelector('button').focus();
      }
    }}>
      <Link className="brand" to="/" aria-label="E|C — на главную" onClick={() => setOpen(false)}>E|C</Link>
      <button className="menu-toggle" type="button" aria-expanded={open}
        aria-controls="navigation" onClick={() => setOpen(!open)}>
        {open ? 'Закрыть' : 'Меню'}
      </button>
      <nav id="navigation" className={open ? 'nav is-open' : 'nav'} aria-label="Основная навигация">
        <NavLink to="/about" onClick={() => setOpen(false)}>О направлении</NavLink>
        <Link to="/#curriculum" onClick={() => setOpen(false)}>Учебный план</Link>
        <a href={admissions} onClick={() => setOpen(false)}>Поступление <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  );
}

const networkRoutes = [
  'M0 233H280L349 302H523L624 201H839L924 286H1123L1207 202H1600',
  'M0 601H223L270 554H474L569 649H836L932 553H1178L1254 629H1600',
  'M94 159H335L400 224H460',
  'M1111 632H1206L1268 694H1488',
  'M470 455H564L657 362H703',
  'M897 419H1008L1082 345H1160',
  'M0 683H369L448 604H533',
  'M1060 151H1298L1360 89H1600',
];
// Horizontal portions of the routes in the 1600 × 800 viewBox.
const networkLanes = [[0, 233, 280], [1207, 202, 1600], [0, 601, 223], [1254, 629, 1600]];

function Hero() {
  const [motionPaused, setMotionPaused] = useState(false);

  return (
    <section className={motionPaused ? 'hero is-network-paused' : 'hero'} aria-labelledby="hero-title">
      <div className="hero-network" aria-hidden="true">
        <svg className="network-board" viewBox="0 0 1600 800" preserveAspectRatio="none" focusable="false">
          <g className="network-traces">
            {networkRoutes.map((d) => <path key={d} d={d} />)}
          </g>
          <g className="network-nodes">
            <circle cx="460" cy="224" r="5" />
            <circle cx="470" cy="455" r="5" />
            <circle cx="1111" cy="632" r="5" />
            <circle cx="1160" cy="345" r="5" />
            <circle cx="349" cy="302" r="3" />
            <circle cx="1360" cy="89" r="4" />
          </g>
          <path className="network-corners" d="M475 148v-21h21m629 21v-21h-21M475 681v21h21m629-21v21h-21" />
        </svg>
        <div className="network-flow">
          {networkLanes.map(([x, y, end]) => (
            <span className="network-lane" key={y} style={{
              left: `${x / 16}%`,
              top: `${y / 8}%`,
              width: `${(end - x) / 16}%`,
            }}><span /></span>
          ))}
        </div>
      </div>

      <div className="hero-copy">
        <h1 id="hero-title">
          <span className="hero-eyebrow">Кибербезопасность в E|C</span>
          <span className="hero-word" aria-hidden="true" lang="en">CYBER</span>
        </h1>
        <p className="hero-facts">2 года обучения · Очно в Бишкеке</p>
        <a className="primary" href={admissions}>Подать заявку <span aria-hidden="true">↗</span></a>
      </div>

      <div className="hero-portrait">
        <div className="portrait-reveal">
          <img src={import.meta.env.BASE_URL + 'cyber-students-portrait.webp'} alt="Двое студентов с ноутбуком и блокнотом"
            width="1000" height="1500" fetchPriority="high" />
        </div>
        <div className="portrait-beam" aria-hidden="true" />
      </div>

      <div className="hero-summary">
        <svg className="summary-emblem" viewBox="0 0 230 178" aria-hidden="true" focusable="false">
          <g className="emblem-contours">
            <path d="M10 131C32 128 42 95 54 73 72 40 96 20 137 22c34 2 56 22 75 16" />
            <path d="M20 145c24-7 36-33 48-57 15-30 37-52 69-53 31-1 48 18 72 13" />
            <path d="M40 153c19-15 26-40 40-65 14-25 31-39 57-39 27 0 42 14 70 13" />
            <path d="M61 160c15-16 20-45 33-67 10-15 25-29 44-29 26 0 37 14 63 12" />
            <path d="M81 160c12-17 15-39 26-57 8-13 18-24 33-24 20 0 30 13 54 11" />
            <path d="M144 95c17 0 30 12 44 10m-91 56c9-13 12-27 16-36" />
            <path d="M155 110c9 4 16 10 27 10m-65 44c6-11 8-20 10-31" />
            <path d="M184 150h22m-11-11v22M18 83h16m-8-8v16" />
            <circle cx="212" cy="38" r="3" />
            <circle cx="40" cy="153" r="2.5" />
          </g>
          <path className="emblem-keyhole" d="M135 89a14 14 0 0 1 8 25l6 23h-27l6-23a14 14 0 0 1 7-25Z" />
        </svg>
        <p className="hero-lead">
          <span>Распознавай атаки.</span>
          <span>Защищай данные.
            <svg className="summary-underline" viewBox="0 0 300 14" preserveAspectRatio="none"
              aria-hidden="true" focusable="false">
              <path d="M3 10Q125 1 294 5M48 12Q169 5 229 7" />
            </svg>
          </span>
        </p>
        <p className="hero-detail">Изучай сетевую безопасность, криптографию и расследование инцидентов на практических кейсах.</p>
        <Link className="text-link" to="/#curriculum">Учебный план <span aria-hidden="true">↓</span></Link>
      </div>
      <button className="network-toggle" type="button" aria-pressed={motionPaused}
        aria-label="Пауза фоновой анимации" title={motionPaused ? 'Продолжить анимацию' : 'Приостановить анимацию'}
        onClick={() => setMotionPaused(!motionPaused)}>
        <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
          {motionPaused ? <path d="m7 4 9 6-9 6z" /> : <path d="M7 5v10m6-10v10" />}
        </svg>
      </button>
    </section>
  );
}
function Program() {
  const content = useRef(null);

  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const sections = content.current.querySelectorAll('.info');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.add('is-visible');
        observer.unobserve(target);
      });
    }, { rootMargin: '0px 0px -8%' });

    sections.forEach((section) => {
      section.classList.add('reveal');
      observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={content}>
      <section className="info" id="about" aria-labelledby="about-title">
        <h2 id="about-title">О программе</h2>
        <p>На программе кибербезопасности Инженерного колледжа студенты изучают защиту сетей и данных, криптографию и реагирование на инциденты.</p>
        <ul className="facts">
          {programFacts.map(({ label, value }) => (
            <li key={label}>{label}<br />{value}</li>
          ))}
        </ul>
        <Link className="text-link" to="/about">Подробнее о направлении <span aria-hidden="true">↗</span></Link>
      </section>
      <section className="info" id="curriculum" aria-labelledby="curriculum-title">
        <h2 id="curriculum-title">Учебный план</h2>
        <ol className="semesters">
          {semesters.map(([title, description], index) => (
            <li key={title}>
              <span>Семестр {index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
        <a className="text-link" href={program + '#curriculum'}>Подробнее на сайте колледжа</a>
      </section>
    </div>
  );
}

function App() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isAbout = location.pathname === '/about';
  const [phase, setPhase] = useState(() => (
    window.location.hash || window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'ready'
      : 'opening'
  ));

  useEffect(() => {
    if (phase === 'ready') return;
    const opening = phase === 'opening';
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    function stopOnReducedMotion(event) {
      if (event.matches) setPhase('ready');
    }
    const timer = window.setTimeout(() => setPhase(opening ? 'revealing' : 'ready'), opening ? 3300 : 4220);
    motion.addEventListener('change', stopOnReducedMotion);
    return () => {
      window.clearTimeout(timer);
      motion.removeEventListener('change', stopOnReducedMotion);
    };
  }, [phase]);

  useEffect(() => {
    document.title = isAbout ? 'О направлении «Кибербезопасность» | E|C' : 'Кибербезопасность | E|C Engineering College';
    if (location.hash === '#curriculum') {
      document.getElementById('curriculum')?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [location, isAbout]);

  return (
    <div className={`site ${isHome ? `is-${phase}` : 'is-ready'}${isAbout ? ' is-about' : ''}`} id="top">
      <div inert={isHome && phase === 'opening'}>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<><Hero /><CyberSkills /><Program /></>} />
            <Route path="/about" element={<AboutProgram />} />
            <Route path="/curriculum" element={<Navigate to="/#curriculum" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <footer><a className="text-link" href={college}>E|C Engineering College</a></footer>
      </div>
      {isHome && phase !== 'ready' && (
        <div className="site-intro" inert={phase === 'revealing'} aria-label="Заставка E|C">
          <div className="intro-brand" aria-hidden="true">
            E|C
            <span />
          </div>
          <button className="intro-skip" type="button" onClick={() => setPhase('revealing')}>Пропустить <span aria-hidden="true">↗</span></button>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<HashRouter><App /></HashRouter>);







