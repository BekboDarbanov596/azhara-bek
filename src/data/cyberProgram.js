export const collegeUrl = 'https://college.edu.kg';
export const admissionsUrl = collegeUrl + '/admissions';
export const cyberProgramUrl = collegeUrl + '/academics/cyber-security';

export const programFacts = [
  { label: 'Срок обучения', value: '2 года' },
  { label: 'Практика', value: '70%' },
  { label: 'Формат', value: 'Очно в Бишкеке' },
  { label: 'Диплом', value: 'Государственного образца' },
];

// Content is based on the college’s program description and four-semester plan.
export const programBranches = [
  {
    id: 'study',
    title: 'Чему учат',
    topics: [
      { title: 'Сети и Linux', text: 'Разбираться в протоколах, работать с командной строкой и понимать, как устроена защита сети.' },
      { title: 'Криптография', text: 'Освоить основы шифрования и понять, как оно помогает защищать информацию.' },
      { title: 'Безопасность веб-приложений', text: 'Изучать типовые уязвимости, оценивать риски и разбирать способы защиты в лаборатории.' },
    ],
  },
  {
    id: 'skills',
    title: 'Навыки выпускника',
    topics: [
      { title: 'Проводить аудит безопасности', text: 'Искать слабые места в учебной среде и делать проект по аудиту сети.' },
      { title: 'Замечать и разбирать инциденты', text: 'Освоить мониторинг событий, реагирование на инциденты и основы цифровой форензики.' },
      { title: 'Вести проект до результата', text: 'Применить навыки на стажировке, подготовить дипломный проект и представить работу на Demo Day.' },
    ],
  },
];
