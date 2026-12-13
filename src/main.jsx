import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import AboutProgram from './AboutProgram.jsx';
import CyberSkills from './CyberSkills.jsx';
import { admissionsUrl as admissions, collegeUrl as college, cyberProgramUrl as program, programFacts } from './data/cyberProgram.js';
import usePageMotion from './usePageMotion.js';
import './styles.css';
import './motion.css';

const semesters = [
  ['Основы', 'Сети и протоколы, Linux, основы криптографии и английский для IT.'],
  ['Защита систем', 'Сетевая безопасность, безопасность веб-приложений и управление рисками.'],
  ['Атака и защита', 'Этичный хакинг, мониторинг, реагирование на инциденты и форензика.'],
  ['Индустрия', 'Стажировка, дипломный проект и Demo Day.'],
];

const navigation = [
  ['/', 'Главная'],
  ['/about', 'О направлении'],
  ['/#curriculum', 'Учебный план'],
  ['/#teachers', 'Преподаватели'],
  ['/#projects', 'Проекты'],
  ['/#contacts', 'Контакты'],
];

function ApplyLink({ className = '' }) {
  return <a className={`primary ${className}`} href={admissions}>Подать заявку <span aria-hidden="true">↗</span></a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);
  const { pathname, hash } = useLocation();
  const currentPage = `${pathname}${hash}`;

  return (
    <header className="header" data-menu-open={open || undefined} onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        menuButton.current.focus();
      }
    }}>
      <Link className="brand" to="/" aria-label="E|C Engineering College — на главную" onClick={() => setOpen(false)}>
        <span className="brand-mark">E|C</span>
        <span className="brand-name">EIC Engineering<br />College</span>
      </Link>
      <button ref={menuButton} className="menu-toggle" type="button" aria-expanded={open}
        aria-controls="navigation" onClick={() => setOpen(!open)}>
        {open ? 'Закрыть' : 'Меню'}
      </button>
      <nav id="navigation" className={open ? 'nav is-open' : 'nav'} aria-label="Основная навигация">
        {navigation.map(([to, label]) => (
          <Link key={to} to={to} aria-current={(to === currentPage || (to === '/' && currentPage === '/#skills')) ? 'page' : undefined} onClick={() => setOpen(false)}>
            {label}
          </Link>
        ))}
        <ApplyLink className="nav-apply" />
      </nav>
      <ApplyLink className="header-apply" />
    </header>
  );
}

function SiteLoader({ onSkip, onExit }) {
  return (
    <div className="site-loader" onAnimationEnd={onExit} onWheel={onSkip} onTouchMove={onSkip}>
      <div className="loader-badge" aria-hidden="true">
        <span className="loader-ring" />
        <span className="loader-mark">E|C</span>
      </div>
      <span className="loader-track" aria-hidden="true" />
      <p className="loader-status" role="status">Загрузка</p>
      <button className="loader-skip" type="button" onClick={onSkip}>Пропустить <span aria-hidden="true">↗</span></button>
    </div>
  );
}

function ProgramOverview({ dialog, trigger }) {
  const [step, setStep] = useState(0);
  const lastStep = semesters.length - 1;
  const [title, description] = semesters[step];

  return (
    <dialog className="overview" ref={dialog} aria-labelledby="overview-title" onClose={() => {
      setStep(0);
      trigger.current?.focus({ preventScroll: true });
    }}>
      <form method="dialog" className="overview-close">
        <button type="submit" aria-label="Закрыть обзор" autoFocus>×</button>
      </form>
      <h2 id="overview-title">Кибербезопасность в E|C за 1 минуту</h2>
      <div className="overview-step" aria-live="polite">
        <p>Семестр {step + 1} из {semesters.length}</p>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <div className="overview-controls">
        <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)}>Назад</button>
        {step === lastStep ? (
          <Link className="primary" to="/#curriculum" onClick={() => dialog.current.close()}>Учебный план <span aria-hidden="true">↘</span></Link>
        ) : (
          <button className="primary" type="button" onClick={() => setStep(step + 1)}>Далее <span aria-hidden="true">→</span></button>
        )}
      </div>
    </dialog>
  );
}

function HeroTyping({ children, delay, interval }) {
  let letterOffset = delay;
  const words = children.split(' ');

  return (
    <>
      <span className="visually-hidden">{children}</span>
      <span className="hero-typing" aria-hidden="true">
        {words.map((word, index) => (
          <React.Fragment key={index}>
            {index > 0 && ' '}
            <span className="hero-typing-word">
              {Array.from(word, (letter, position) => {
                const offset = letterOffset;
                letterOffset += interval;
                return <span key={position} className="hero-typing-letter" style={{ '--letter-offset': `${offset}ms` }}>{letter}</span>;
              })}
            </span>
          </React.Fragment>
        ))}
      </span>
    </>
  );
}

function Hero() {
  const dialog = useRef(null);
  const overviewTrigger = useRef(null);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="hero-eyebrow"><HeroTyping delay={80} interval={25}>Специальность E|C</HeroTyping></p>
        <h1 id="hero-title">
          <span className="hero-word" lang="en"><HeroTyping delay={160} interval={115}>CYBER</HeroTyping></span>
          <span className="hero-subtitle"><HeroTyping delay={630} interval={23}>Кибербезопасность в E|C</HeroTyping></span>
        </h1>
        <p className="hero-intro"><HeroTyping delay={900} interval={15}>Подготовка специалистов по защите информации и анализу киберугроз.</HeroTyping></p>
        <div className="hero-actions">
          <ApplyLink />
          <button type="button" className="overview-trigger" ref={overviewTrigger} onClick={() => dialog.current.showModal()}>
            <span className="play-icon" aria-hidden="true" />
            Узнать за 1 минуту
          </button>
        </div>
      </div>
      <div className="hero-summary">
        <p className="hero-lead">
          <span><HeroTyping delay={260} interval={29}>Распознавай атаки.</HeroTyping></span>
          <span><HeroTyping delay={750} interval={24}>Защищай данные.</HeroTyping></span>
        </p>
        <p className="hero-detail"><HeroTyping delay={1070} interval={11}>Изучай сетевую безопасность, криптографию и расследование инцидентов на практических кейсах.</HeroTyping></p>
      </div>
      <div className="hero-art">
        <img className="hero-landscape" src={`${import.meta.env.BASE_URL}cyber-landscape.webp`} alt="" fetchPriority="high" />
        <div className="hero-halo" aria-hidden="true">
          <div className="hero-halo-drawing"><span /><span /></div>
        </div>
        <div className="hero-shield" aria-hidden="true"><span /></div>
        <img className="hero-portrait" src={`${import.meta.env.BASE_URL}cyber-students-portrait.webp`}
          alt="Двое студентов с ноутбуком и блокнотом" width="1000" height="1500" fetchPriority="high" />
      </div>
      <div className="hero-wave" aria-hidden="true" />
      <Link className="hero-down" to="/#skills">
        Чему учат
        <span aria-hidden="true" />
      </Link>
      <ProgramOverview dialog={dialog} trigger={overviewTrigger} />
    </section>
  );
}

function Program() {
  return (
    <>
      <section className="info" id="about" aria-labelledby="about-title" data-reveal>
        <h2 id="about-title">О программе</h2>
        <p>На программе кибербезопасности Инженерного колледжа студенты изучают защиту сетей и данных, криптографию и реагирование на инциденты.</p>
        <ul className="facts">
          {programFacts.map(({ label, value }) => (
            <li key={label}>{label}<br />{value}</li>
          ))}
        </ul>
        <Link className="text-link" to="/about">Подробнее о направлении <span aria-hidden="true">↗</span></Link>
      </section>
      <section className="info" id="curriculum" aria-labelledby="curriculum-title" data-reveal>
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
      <section className="info" id="teachers" aria-labelledby="teachers-title" data-reveal>
        <h2 id="teachers-title">Преподаватели</h2>
        <a className="text-link" href={program}>Страница направления на сайте колледжа <span aria-hidden="true">↗</span></a>
      </section>
      <section className="info" id="projects" aria-labelledby="projects-title" data-reveal>
        <h2 id="projects-title">Проекты</h2>
        <p>На программе студенты готовят проект по аудиту сети, выполняют дипломный проект и представляют свою работу на Demo Day.</p>
      </section>
    </>
  );
}

function App() {
  const site = useRef(null);
  const location = useLocation();
  const isAbout = location.pathname === '/about';
  const isHome = location.pathname === '/';
  const [isIntroducing, setIsIntroducing] = useState(() => (
    isHome && !location.hash && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ));
  const introVisible = isIntroducing && isHome && !location.hash;
  usePageMotion(site, location.pathname);

  function focusHomeLink() {
    site.current?.querySelector('.brand')?.focus({ preventScroll: true });
  }

  function skipIntro(event) {
    setIsIntroducing(false);
    if (event.type === 'click' && event.detail === 0) focusHomeLink();
  }

  useEffect(() => {
    if (!isHome || location.hash) setIsIntroducing(false);
    document.title = isAbout ? 'О направлении «Кибербезопасность» | E|C' : 'Кибербезопасность | E|C Engineering College';
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
      target.scrollIntoView({ behavior });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [location, isAbout, isHome]);

  return (
    <div className={`site${isAbout ? ' is-about' : ''}${introVisible ? ' is-introducing' : ''}`} id="top" ref={site}
      onFocusCapture={introVisible ? (event) => {
        if (!event.target.closest('.site-loader')) setIsIntroducing(false);
      } : undefined}
      onKeyDown={introVisible ? (event) => {
        if (event.key === 'Escape') skipIntro(event);
      } : undefined}
      onAnimationEnd={introVisible ? (event) => {
        if (event.target === event.currentTarget && event.animationName === 'hero-intro-focus') setIsIntroducing(false);
      } : undefined}>
      {introVisible && <SiteLoader onSkip={skipIntro} onExit={(event) => {
        if (event.target === event.currentTarget && event.animationName === 'site-loader-exit' &&
          event.currentTarget.contains(document.activeElement)) focusHomeLink();
      }} />}
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<><Hero /><CyberSkills /><Program /></>} />
          <Route path="/about" element={<AboutProgram />} />
          <Route path="/curriculum" element={<Navigate to="/#curriculum" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer id="contacts" aria-labelledby="contacts-title" data-reveal>
        <h2 id="contacts-title">Контакты</h2>
        <a className="text-link" href={college}>E|C Engineering College <span aria-hidden="true">↗</span></a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<HashRouter><App /></HashRouter>);
