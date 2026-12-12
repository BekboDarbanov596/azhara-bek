import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const college = 'https://college.edu.kg';
const admissions = college + '/admissions';
const program = college + '/academics/cyber-security';
const semesters = [
  ['Основы', 'Сети и протоколы, Linux, основы криптографии и английский для IT.'],
  ['Защита систем', 'Сетевая безопасность, безопасность веб-приложений и управление рисками.'],
  ['Атака и защита', 'Этичный хакинг, мониторинг, реагирование на инциденты и форензика.'],
  ['Индустрия', 'Стажировка, дипломный проект и Demo Day.'],
];
const links = [
  ['О программе', '#about'],
  ['Учебный план', '#curriculum'],
  ['Поступление', admissions],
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
      <a className="brand" href="#top" aria-label="E|C — на главную">E|C</a>
      <button className="menu-toggle" type="button" aria-expanded={open}
        aria-controls="navigation" onClick={() => setOpen(!open)}>
        {open ? 'Закрыть' : 'Меню'}
      </button>
      <nav id="navigation" className={open ? 'nav is-open' : 'nav'} aria-label="Основная навигация">
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}{href === admissions && <span aria-hidden='true'> ↗</span>}</a>
        ))}
      </nav>
    </header>
  );
}

function Hero() {
  const [replay, setReplay] = useState(0);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div key={replay} className={replay ? 'cover-scene manual-replay' : 'cover-scene'} aria-hidden="true">
        <div className="cover-type">
          <img className="cover-art" src={import.meta.env.BASE_URL + 'cyber-cover.png'}
            alt="" width="1672" height="941" fetchPriority="high" />
          <svg className="cover-lettering" viewBox="0 0 1672 941" preserveAspectRatio="none">
            <defs>
              <mask id="security-ink" maskUnits="userSpaceOnUse" x="0" y="455" width="780" height="255">
                <rect x="0" y="455" width="780" height="255" fill="white" />
                <g className="ink-paths" fill="none" stroke="black" strokeLinecap="round" strokeLinejoin="round">
                  <path id="ink-first" pathLength="1" strokeWidth="55" d="M216 525Q270 446 201 484Q129 521 78 577Q68 592 153 587Q253 586 184 628Q121 673 62 688" />
                  <path id="ink-word" pathLength="1" strokeWidth="47" d="M177 634Q209 590 272 563Q319 544 277 582L220 621Q179 655 268 620L330 555Q380 511 328 583Q298 628 372 592L416 540Q455 509 417 576Q400 611 465 573L512 529Q536 502 494 567L483 586Q493 566 561 525L525 581Q514 602 570 569L625 484L574 568Q550 601 619 563L666 525L633 580Q640 599 716 530L625 683" />
                  <path pathLength="1" strokeWidth="34" d="M535 520L655 499M556 496L563 486" />
                  <path id="ink-underline" pathLength="1" strokeWidth="30" d="M286 685Q458 634 757 605" />
                </g>
              </mask>
            </defs>
            <g className="cyber-letters">
              <rect x="42" y="186" width="137" height="370" />
              <rect x="179" y="186" width="144" height="370" />
              <rect x="323" y="186" width="135" height="370" />
              <rect x="458" y="186" width="111" height="370" />
              <rect x="569" y="186" width="137" height="370" />
            </g>
            <rect className="security-paper" x="30" y="463" width="745" height="245" mask="url(#security-ink)" />
            <g className="ink-tip" fill="none" strokeLinecap="round">
              <use href="#ink-first" />
              <use href="#ink-word" />
              <use href="#ink-underline" />
            </g>
          </svg>
        </div>
        <div className="cover-collage">
          <div className="cover-sun" />
          <div className="cover-mountains">
            <img src={import.meta.env.BASE_URL + 'cyber-mountains.webp'} alt="" />
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">
              <path pathLength="1" vectorEffect="non-scaling-stroke"
                d="M2 43 6 37 10 37 14 31 18 32 22 29 26 24 30 19 34 12 36 7 38 7 40 11 44 16 48 21 52 26 56 25 60 31 64 27 68 25 72 19 76 23 80 19 84 20 88 15 92 13 94 16 96 13 98 19" />
            </svg>
          </div>
          <div className="cover-person cover-standing">
            <img src={import.meta.env.BASE_URL + 'cyber-standing.webp'} alt="" />
          </div>
          <div className="cover-person cover-seated">
            <img src={import.meta.env.BASE_URL + 'cyber-seated.webp'} alt="" />
          </div>
          <svg className="signal-lines" viewBox="0 0 1672 941" preserveAspectRatio="none">
            <path pathLength="1" d="M766 503h52l52-52h134" />
            <path pathLength="1" d="M1497 245l58-56h54" />
          </svg>
        </div>
      </div>
      <div className="hero-copy">
        <h1 id="hero-title">Кибербезопасность</h1>
        <p>Научись защищать данные, сети<br className="wide-break" /> и цифровые сервисы.</p>
        <div className="actions">
          <a className="primary" href={admissions}>Поступить <span aria-hidden="true">↗</span></a>
          <a className="text-link" href="#curriculum">Учебный план <span aria-hidden="true">↓</span></a>
          <button className="replay" type="button" onClick={() => setReplay((run) => run + 1)} aria-label="Повторить анимацию обложки">↻</button>
        </div>
      </div>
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
          {['2 года', '70% практики', 'Очно в Бишкеке', 'Диплом государственного образца'].map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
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
  return (
    <div className="site" id="top">
      <Header />
      <main><Hero /><Program /></main>
      <footer><a className="text-link" href={college}>E|C Engineering College</a></footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);







