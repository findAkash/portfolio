import {
  dataScience,
  frontend,
  backend,
  ux,
  devops,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  nodejs,
  git,
  figma,
  docker,
  postgresql,
  python,
  django,
  mysql,
  mongodb,
  milvus,
  numpy,
  panda,
  go,
  // matplotlib,
  scikitlearn,
  nltk,
  jenkins,
  rasa,
  komikult, //
  leaderboard,
  math,
  movie,
  nyeusi,
  space,
  coverhunt,
  dcc,
  kelhel,
  microverse,
  digi,
  qonto,
  ltech,
  globalTalent
} from '../assets';

export const navLinks = [
  {
    id: 'about',
    title: 'About',
  },
  // {
  //   id: 'projects',
  //   title: 'Projects',
  // },
  {
    id: 'work',
    title: 'Experinces',
  },
  {
    id: 'skills',
    title: 'Skills',
  },
  {
    id: 'contact',
    title: 'Contact',
  },
];

const services = [
  {
    title: 'Backend Developer',
    icon: backend,
  },
  {
    title: 'Frontend Developer',
    icon: frontend,
  },
  {
    title: 'Data Science',
    icon: dataScience,
  },
  {
    title: 'UI/UX Design',
    icon: ux,
  },
  {
    title: 'DevOps',
    icon: devops,
  },
];

const technologies = [
  {
    name: 'Go',
    icon: go
  },
  {
    name: 'Python',
    icon: python,
  },
  {
    name: 'Milvus',
    icon: milvus,
  },
  {
    name: 'Numpy',
    icon: numpy,
  },
  {
    name: 'Panda',
    icon: panda,
  },
  // {
  //   name: 'Matplotlib',
  //   icon: matplot,
  // },
  {
    name: 'Scikit-learn',
    icon: scikitlearn,
  },
  {
    name: 'NLTK',
    icon: nltk,
  },
  {
    name: 'Django',
    icon: django,
  },
  {
    name: 'HTML',
    icon: html,
  },
  {
    name: 'CSS',
    icon: css,
  },
  {
    name: 'JavaScript',
    icon: javascript,
  },
  {
    name: 'TypeScript',
    icon: typescript,
  },
  {
    name: 'React JS',
    icon: reactjs,
  },
  {
    name: 'Node JS',
    icon: nodejs,
  },
  {
    name: 'MySQL',
    icon: mysql,
  },
  {
    name: 'MongoDB',
    icon: mongodb,
  },
  // {
  //   name: 'Express JS',
  //   icon: expressjs,
  // },
  {
    name: 'PostgreSQL',
    icon: postgresql,
  },
  {
    name: 'Git',
    icon: git,
  },
  {
    name: 'Figma',
    icon: figma,
  },
  {
    name: 'Docker',
    icon: docker,
  },
  // {
  //   name: 'GitLab',
  //   icon: gitlab,
  // },
  {
    name: 'Jenkins',
    icon: jenkins,
  },
  {
    name: 'Rasa Chatbot',
    icon: rasa,
  },
];

const experiences = [
  {
    title: 'Backend Engineer',
    company_name: 'Qonto',
    icon: qonto,
    iconBg: '#333333',
    date: 'Feb 2025 - Present',
  },
  {
    title: 'Softwarer Engineer',
    company_name: 'GlobalTalent LLC',
    icon: globalTalent,
    iconBg: '#333333',
    date: 'Nov 2023 - Aug 2024',
  },
  {
    title: 'Software Developer',
    company_name: 'Ltech Services Inc',
    icon: ltech,
    iconBg: '#333333',
    date: 'Aug 2023 - Aug 2024',
  },
  {
    title: 'Software Engineer',
    company_name: 'Degi Technology Nepal',
    icon: digi,
    iconBg: '#333333',
    date: 'Aug 2022 - Jul 2023',
  },
  {
    title: 'Python Developer',
    company_name: 'Trimax IT & Infrastructure Development',
    icon: coverhunt,
    iconBg: '#333333',
    date: 'Aug 2021 - Jul 2022',
  },

];

const projects = [
  {
    id: 'project-1',
    name: 'KomiKult',
    description: 'A comic characters list app that displays Marvel characters.',
    tags: [
      {
        name: 'react',
        color: 'blue-text-gradient',
      },
      {
        name: 'mongodb',
        color: 'green-text-gradient',
      },
      {
        name: 'tailwind',
        color: 'pink-text-gradient',
      },
    ],
    image: komikult,
    repo: 'https://github.com/shaqdeff/KomiKult',
    demo: 'https://shaqdeff.github.io/KomiKult/',
  },
  {
    id: 'project-2',
    name: 'Leaderboard',
    description:
      'A leaderboard list app that displays scores submitted by different players.',
    tags: [
      {
        name: 'react',
        color: 'blue-text-gradient',
      },
      {
        name: 'restapi',
        color: 'green-text-gradient',
      },
      {
        name: 'scss',
        color: 'pink-text-gradient',
      },
    ],
    image: leaderboard,
    repo: 'https://github.com/shaqdeff/Leaderboard',
    demo: 'https://shaqdeff.github.io/Leaderboard/',
  },
  {
    id: 'project-3',
    name: 'Math Magicians',
    description: 'This is a single-page calculator app built with React',
    tags: [
      {
        name: 'nextjs',
        color: 'blue-text-gradient',
      },
      {
        name: 'supabase',
        color: 'green-text-gradient',
      },
      {
        name: 'css',
        color: 'pink-text-gradient',
      },
    ],
    image: math,
    repo: 'https://github.com/shaqdeff/Math-Magicians',
    demo: 'https://inspiring-medovik-37d3b3.netlify.app/',
  },
  {
    id: 'project-4',
    name: 'Movie Metro',
    description: `A single-page application that allows users to search for any movie or show's ratings and its details.`,
    tags: [
      {
        name: 'nextjs',
        color: 'blue-text-gradient',
      },
      {
        name: 'supabase',
        color: 'green-text-gradient',
      },
      {
        name: 'css',
        color: 'pink-text-gradient',
      },
    ],
    image: movie,
    repo: 'https://github.com/shaqdeff/Movie-Metro',
    demo: 'https://movie-metro.netlify.app/',
  },
  {
    id: 'project-5',
    name: 'Nyeusi Fest Site',
    description:
      'This is a demo concert website for a music festival called Nyeusi.',
    tags: [
      {
        name: 'nextjs',
        color: 'blue-text-gradient',
      },
      {
        name: 'supabase',
        color: 'green-text-gradient',
      },
      {
        name: 'css',
        color: 'pink-text-gradient',
      },
    ],
    image: nyeusi,
    repo: 'https://github.com/shaqdeff/Nyeusi-Fest-Site',
    demo: 'https://shaqdeff.github.io/Nyeusi-Fest-Site/',
  },
];

export { services, technologies, experiences, projects };
