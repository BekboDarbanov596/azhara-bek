import React from 'react';
import './cyber-skills.css';

const groups = [
  [
    ['networks', 'Защита', 'сетей'],
    ['applications', 'Безопасность', 'приложений'],
    ['data', 'Защита', 'данных'],
  ],
  [
    ['cryptography', 'Криптография'],
    ['threats', 'Анализ', 'угроз'],
    ['incidents', 'Расследование', 'инцидентов'],
  ],
];
const assetBase = import.meta.env.BASE_URL;
const studentImages = ['cyber-student-left.webp', 'cyber-student-right.webp'];

function SkillsTerrain({ mobile = false }) {
  const className = mobile ? 'skills-landscape skills-landscape-mobile' : 'skills-landscape';
  const source = `${assetBase}cyber-landscape.webp`;

  return (
    <>
      <img className={className} src={source} alt="" loading="lazy" />
      <img className={`${className} skills-grass`} src={source} alt="" loading="lazy" />
    </>
  );
}

export default function CyberSkills() {
  return (
    <section className="cyber-skills" id="skills" aria-labelledby="cyber-skills-title">
      <h2 id="cyber-skills-title" className="visually-hidden">Чему учат на направлении «Кибербезопасность»</h2>
      <SkillsTerrain />
      {groups.map((group, index) => (
        <div className="skills-panel" key={group[0][0]}>
          <SkillsTerrain mobile />
          <img className="skills-branch" src={`${assetBase}cyber-tree-branch.webp`} alt="" loading="lazy" />
          <div className="skills-seat">
            <img className="skills-student" src={assetBase + studentImages[index]} alt="" loading="lazy" />
          </div>
          <ul className="skills-group">
            {group.map(([id, firstLine, secondLine]) => (
              <li className={`skill skill-${id}`} key={id}>
                {firstLine}{secondLine && <><br />{secondLine}</>}
                <span className="skill-rule" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
