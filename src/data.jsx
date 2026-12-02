import { KeetoMock, MathMock, SmartegoMock } from './components/Mocks'

const GH = 'https://github.com/YahyaOsama2612'

export const profile = {
  email: 'oyahya868@gmail.com',
  github: GH,
  linkedin: 'https://www.linkedin.com/in/yahyaosama',
}

export const navLinks = [
  ['live', 'Live demos'],
  ['work', 'Products'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['cv', 'CV'],
  ['contact', 'Contact'],
]

export const rotatingWords = ['dashboards', 'real-time maps', 'landing pages', 'admin portals']

export const stats = [
  { n: 3, text: 'products built at Wego Tech: Keeto, Smartego, Math House' },
  { n: 9, text: 'GitHub repositories across the three products' },
  { label: '2024', text: 'building professionally since April' },
]

export const technologies = [
  'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux', 'Vite', 'shadcn/ui', 'Socket.IO', 'Leaflet',
  'REST APIs', 'Angular', 'Material UI', 'Git', 'C#', '.NET Core', 'ASP.NET Web API', 'Entity Framework', 'SQL Server',
]

export const liveSites = [
  {
    domain: 'keeto.org',
    kind: 'Landing page',
    title: 'Keeto website',
    desc: 'The Keeto marketing website. The site describes Keeto as the connected operating system for restaurants: QR menus, online ordering, POS, kitchen dashboard and delivery tracking in one platform.',
    href: 'https://keeto.org',
  },
  {
    domain: 'smartego.org',
    kind: 'Landing page',
    title: 'Smartego website',
    desc: 'The Smartego landing page. The site presents Smartego as automated replies for WhatsApp and Messenger.',
    href: 'https://smartego.org/',
  },
  {
    domain: 'orderfood.keeto.org',
    kind: 'User app',
    title: 'Keeto customer app',
    desc: 'The Keeto app where customers order. The site describes a food delivery service that connects people with local restaurants and a wide range of cuisines.',
    href: 'https://orderfood.keeto.org',
  },
]

export const products = [
  {
    title: 'Math House',
    Mock: MathMock,
    surface: 'Teacher, student and admin dashboards',
    desc: 'A learning platform for online sessions and student exams, with admin control.',
    surfaces: [
      { href: `${GH}/TeacherDashboard`, name: 'Teacher dashboard', stack: 'React, Vite, Tailwind CSS' },
      { href: `${GH}/student-math`, name: 'Student dashboard', stack: 'React, TypeScript, shadcn/ui' },
      { href: `${GH}/AdminMathHouse`, name: 'Admin dashboard', stack: 'React, TypeScript, shadcn/ui' },
    ],
    highlights: [
      'Moved the teacher dashboard from an inline-script prototype into React: view switching and modals now run on React state.',
      'Card content lives in one data file, so real API data can replace it without touching the components.',
      'The teacher dashboard uses React, Vite and Tailwind CSS. The admin and student dashboards use TypeScript and shadcn/ui.',
    ],
  },
  {
    title: 'Keeto',
    Mock: KeetoMock,
    surface: 'Super Admin, user app, landing page, delivery dashboard',
    desc: 'A food ordering ecosystem with a Super Admin dashboard, a customer app, a marketing website and a delivery dashboard.',
    surfaces: [
      { href: `${GH}/DeliveryDashborad`, name: 'Delivery dashboard', stack: 'Live courier tracking: Socket.IO, JWT, Leaflet map, fleet heatmap' },
      { href: `${GH}/KeetoLandingPage`, name: 'Landing page', stack: 'React, Vite, Oxlint' },
      { href: 'https://github.com/mohamedsedekmohamed/Keeto-Order-', name: 'Super Admin and user app, team repository', stack: 'Hosted on mohamedsedekmohamed’s account' },
      { href: 'https://github.com/olaalam/Keeto', name: 'Keeto, team repository', stack: 'Hosted on olaalam’s account' },
    ],
    highlights: [
      'Live courier tracking: a Socket.IO room per order delivers location, pickup and delivery events, and rooms are left when the page closes.',
      'The socket connection is authenticated with a JWT, and positions are drawn on a Leaflet map backed by OpenStreetMap.',
      'A fleet heatmap shows active couriers and marks only the drivers who have active orders.',
      'The repository documents what the backend must provide: handshake authentication, room authorization and numeric coordinates.',
      'The landing page is linted with Oxlint.',
    ],
  },
  {
    title: 'Smartego',
    Mock: SmartegoMock,
    surface: 'Super Admin and landing page',
    desc: 'An AI agent platform with an interactive Super Admin management portal and a landing page.',
    surfaces: [
      { href: `${GH}/Smartego`, name: 'Super Admin portal', stack: 'React, Vite' },
      { href: `${GH}/LamdingPageSmartego`, name: 'Landing page', stack: 'Vite, with an .env.example for configuration' },
    ],
    highlights: [
      'The Super Admin portal is built with React and Vite.',
      <>The landing page ships with an <code>.env.example</code>, so configuration is documented for anyone setting it up.</>,
    ],
  },
]

export const projects = [
  {
    product: 'Keeto',
    name: 'DeliveryDashborad',
    desc: 'Live delivery tracking for a shipping company. Managers see every courier on a fleet map, with a heatmap of active drivers. Opening an order shows the courier, branch and destination on a map, and the position updates live as the courier moves, until the order is picked up and delivered.',
    tags: ['React', 'Vite', 'Socket.IO', 'Leaflet', 'JWT'],
    links: [{ label: 'View repository', href: `${GH}/DeliveryDashborad` }],
  },
  {
    product: 'Keeto',
    name: 'KeetoLandingPage',
    desc: 'The marketing website for the Keeto food ordering platform: the first page visitors see before they use the customer app.',
    tags: ['React', 'Vite', 'Oxlint'],
    links: [
      { label: 'View repository', href: `${GH}/KeetoLandingPage` },
      { label: 'Open live site', href: 'https://keeto.org', external: true },
    ],
  },
  {
    product: 'Keeto',
    name: 'Keeto Super Admin and customer app',
    desc: 'The control dashboard for running the food ordering platform, and the app customers use to order. Built with REST API integration. The repositories sit on teammates’ accounts.',
    tags: ['React', 'Next.js', 'Tailwind CSS', 'REST APIs', '.NET'],
    links: [
      { label: 'View repository', href: 'https://github.com/mohamedsedekmohamed/Keeto-Order-' },
      { label: 'Open customer app', href: 'https://orderfood.keeto.org', external: true },
    ],
  },
  {
    product: 'Math House',
    name: 'TeacherDashboard',
    desc: 'The teacher’s workspace in Math House: a dashboard with schedule items, students, past sessions and feedback. It was converted from an HTML prototype into React, with views and modals driven by React state.',
    tags: ['React', 'Vite', 'Tailwind CSS'],
    links: [{ label: 'View repository', href: `${GH}/TeacherDashboard` }],
  },
  {
    product: 'Math House',
    name: 'student-math',
    desc: 'The student side of Math House, the platform for online sessions and student exams.',
    tags: ['React', 'TypeScript', 'Vite', 'shadcn/ui'],
    links: [{ label: 'View repository', href: `${GH}/student-math` }],
  },
  {
    product: 'Math House',
    name: 'AdminMathHouse',
    desc: 'The admin dashboard of Math House, where administrators control the learning platform.',
    tags: ['React', 'TypeScript', 'Vite', 'shadcn/ui'],
    links: [{ label: 'View repository', href: `${GH}/AdminMathHouse` }],
  },
  {
    product: 'Smartego',
    name: 'Smartego',
    desc: 'The Super Admin portal of Smartego, an AI agent platform. Administrators use it to manage the platform.',
    tags: ['React', 'Vite', 'ESLint'],
    links: [{ label: 'View repository', href: `${GH}/Smartego` }],
  },
  {
    product: 'Smartego',
    name: 'LamdingPageSmartego',
    desc: <>The marketing landing page for Smartego, with its configuration documented in an <code>.env.example</code> file.</>,
    tags: ['Vite', 'Landing page'],
    links: [
      { label: 'View repository', href: `${GH}/LamdingPageSmartego` },
      { label: 'Open live site', href: 'https://smartego.org/', external: true },
    ],
  },
]

export const jobs = [
  {
    when: 'Apr 2025 – present',
    title: 'Front-End Developer, Wego Tech',
    points: [
      'Built responsive web apps with React.js, Next.js and TypeScript.',
      'Delivered Super Admin dashboards, user apps and marketing pages for Keeto, Smartego and Math House.',
      'Integrated REST APIs and managed application state for real-time user experiences.',
    ],
  },
  {
    when: 'Apr 2024 – present',
    title: 'Freelance Full-Stack Developer',
    points: [
      'Built client portfolios, community platforms (including HackerRank Community) and responsive web apps.',
      'Designed custom UI components with React, TypeScript and Tailwind CSS.',
      'Added .NET backend integrations alongside the front-end work.',
    ],
  },
  {
    when: 'Jul 2022 – Oct 2022',
    title: 'Web Testing Intern, AppSoft',
    points: ['Wrote test scenarios, ran test cases, reported bugs and verified fixes.'],
  },
  {
    when: 'Jul 2021 – Oct 2021',
    title: 'Data Analyst Intern, IBM',
    points: ['Cleaned and visualized datasets with Excel, R and Power BI.'],
  },
]

export const skills = [
  ['Languages', 'JavaScript (ES6+), TypeScript, C#, HTML5, CSS3'],
  ['Frameworks and UI', 'React.js, Next.js, Angular, Material UI, Tailwind CSS, shadcn/ui'],
  ['State, data, real-time', 'Redux, Context API, Socket.IO, Leaflet, MongoDB'],
  ['Back end', 'C#, .NET Core, ASP.NET Web API, Entity Framework, SQL Server'],
  ['Practices', 'Git and GitHub, REST APIs, SOLID, OOP, SEO'],
  ['Education', 'B.Sc. Computers and Data Science, Alexandria University, 2019–2023'],
]

export const cvs = [
  {
    title: 'Front-End CV',
    desc: 'My front-end focused CV: React, Next.js and TypeScript.',
    file: 'Yahya_Osama_CV_FrontEnd.pdf',
  },
  {
    title: 'Full-Stack (.NET) CV',
    desc: 'The full-stack version of my CV, with C# and ASP.NET Web API alongside the front-end work.',
    file: 'Yahya_Osama_CV_FullStack_DotNET.pdf',
  },
]
