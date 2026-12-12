import React from 'react';
import './cyber-skills.css';

const artwork = `${import.meta.env.BASE_URL}cyber-branches.webp`;

export default function CyberSkills() {
  return (
    <section className="cyber-skills" aria-labelledby="cyber-skills-title">
      <div className="cyber-skills-description">
        <h2 id="cyber-skills-title">Чему учат на направлении «Кибербезопасность»</h2>
        <ul>
          <li>Защита сетей</li>
          <li>Безопасность приложений</li>
          <li>Защита данных</li>
          <li>Криптография</li>
          <li>Анализ угроз</li>
          <li>Расследование инцидентов</li>
        </ul>
      </div>
      <div className="cyber-skills-panel">
        <img src={artwork} width="2560" height="1302" alt="" loading="lazy" decoding="async" />
      </div>
      <div className="cyber-skills-panel cyber-skills-panel-right">
        <img src={artwork} width="2560" height="1302" alt="" loading="lazy" decoding="async" />
      </div>
    </section>
  );
}
