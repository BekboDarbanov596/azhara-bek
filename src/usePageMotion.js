import { useEffect } from 'react';

export default function usePageMotion(siteRef, pathname) {
  useEffect(() => {
    const site = siteRef.current;
    const header = site.querySelector('.header');
    const hero = site.querySelector('.hero');
    const skills = site.querySelector('.cyber-skills');
    const skillsStage = skills?.querySelector('.skills-stage');
    let skillsProgress = 0;
    let previousScroll = Math.max(0, window.scrollY);
    let scrollFrame = 0;

    function updateScroll() {
      scrollFrame = 0;
      const position = Math.max(0, window.scrollY);
      const nearTop = position < header.offsetHeight + 32;
      const heroBounds = hero?.getBoundingClientRect();
      const skillsBounds = skills?.getBoundingClientRect();
      const skillsTravel = skillsStage ? skillsBounds.height - skillsStage.offsetHeight : 0;
      const nextSkillsProgress = skillsTravel > 1
        ? Math.max(0, Math.min(1, -skillsBounds.top / skillsTravel))
        : 0;

      header.toggleAttribute('data-docked', position > 24);
      if (nearTop || Math.abs(position - previousScroll) >= 8) {
        header.toggleAttribute('data-scroll-hidden', !nearTop && position > previousScroll);
        previousScroll = position;
      }
      if (heroBounds?.height) {
        const progress = Math.max(0, Math.min(1, -heroBounds.top / heroBounds.height));
        site.style.setProperty('--hero-scroll', progress.toFixed(3));
      }
      if (nextSkillsProgress !== skillsProgress) {
        skillsProgress = nextSkillsProgress;
        skillsStage.style.setProperty('--skills-scroll-progress', skillsProgress.toFixed(4));
        skillsStage.toggleAttribute('data-scene-complete', skillsProgress >= .9);
      }
    }

    function queueScrollUpdate() {
      if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScroll);
    }

    const pending = 'IntersectionObserver' in window
      ? [...site.querySelectorAll('[data-reveal]')].filter((element) => (
        element.getBoundingClientRect().top >= window.innerHeight
      ))
      : [];
    const observer = pending.length ? new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.removeAttribute('data-reveal-pending');
        observer.unobserve(target);
      }
    }, { rootMargin: '0px 0px -7% 0px' }) : null;

    for (const element of pending) {
      element.setAttribute('data-reveal-pending', '');
      observer.observe(element);
    }
    updateScroll();
    window.addEventListener('scroll', queueScrollUpdate, { passive: true });
    window.addEventListener('resize', queueScrollUpdate);

    return () => {
      window.removeEventListener('scroll', queueScrollUpdate);
      window.removeEventListener('resize', queueScrollUpdate);
      window.cancelAnimationFrame(scrollFrame);
      observer?.disconnect();
      for (const element of pending) element.removeAttribute('data-reveal-pending');
      header.removeAttribute('data-docked');
      header.removeAttribute('data-scroll-hidden');
      site.style.removeProperty('--hero-scroll');
    };
  }, [siteRef, pathname]);
}
