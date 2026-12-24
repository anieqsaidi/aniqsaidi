export const profile = {
  name: 'Aniq Saidi',
  role: 'Software Engineer',
  location: 'Selangor, Malaysia',
  email: 'aniqsaidi.official@gmail.com',
  linkedin: 'https://www.linkedin.com/in/aniqsaidi/',
  summary:
    'I build systems, optimize SQL, improve UIs, and occasionally lose four hours to a missing comma.',
  summaryDetail:
    'Across healthcare, cloud, data, and AI, I turn complex workflows into reliable, user-friendly software.',
  summaryNote: 'Currently brewing software for public healthcare.',
  summarySignoff: 'Always learning. Still debugging.',
  // availability: "Available after one month's notice.",
  languages: ['Malay - Native', 'English - Full professional proficiency'],
} as const;

export const experience = [
  {
    role: 'Software Engineer',
    company: 'Rakan KKM Sdn. Bhd.',
    location: 'Federal Territory of Kuala Lumpur',
    period: 'May 2026 - Present',
    start: '2026-05',
    summary: 'Primary developer for six healthcare, enterprise and corporate applications.',
    highlights: [
      'Serve as the primary developer for six applications. I built five from scratch and am modernising an inherited patient management system.',
      'Rework the PHP and MySQL patient portal as a mobile-first progressive web app supporting appointment booking, patient profiles, dependants and bilingual access. Extend it to Android and iOS with Capacitor and build SQL dashboards for operational reporting.',
      'Develop a Laravel and MySQL helpdesk that routes tickets to departments, monitors service levels, controls access by role and reports on performance.',
      'Build an attendance system with digital clock-in and clock-out, HR approvals, audit trails and automated reports. Extend it to Android using Capacitor.',
      'Develop a Laravel and MySQL HR platform that centralises employee records and supports employee self-service.',
      'Build accessible, bilingual corporate websites with Astro, Tailwind CSS and JavaScript for desktop and mobile visitors.',
      'Automate functional and regression tests with PHPUnit and Playwright across desktop and mobile environments.',
    ],
    skills: ['PHP', 'Laravel', 'MySQL', 'SQL', 'JavaScript', 'HTML', 'CSS', 'Astro', 'Tailwind CSS', 'Capacitor', 'Android', 'iOS', 'PHPUnit', 'Playwright'],
  },
  {
    role: 'Senior Systems Engineer',
    company: 'Fujitsu Systems Global Solutions Management Sdn. Bhd.',
    location: 'Federal Territory of Kuala Lumpur',
    period: 'Sep 2022 - Apr 2026',
    start: '2022-09',
    summary: 'Built enterprise dashboards, migrated BI platforms and optimised data pipelines for management reporting.',
    highlights: [
      'Built Qlik Sense and Tableau dashboards as part of a five-person team that delivered 23 Tableau dashboards in three months.',
      'Migrated dashboards from Pegasus to Qlik Sense and from Qlik Sense to Tableau, rebuilding visualisations and improving reports.',
      'Developed and optimised SQL queries in Amazon Redshift and managed ETL processes for data integration and reporting.',
      'Built cost management and employee analytics dashboards for management reporting.',
    ],
    skills: ['Qlik Sense', 'Tableau', 'Pegasus', 'SQL', 'AWS Redshift', 'ETL'],
  },
  {
    role: 'Systems Engineer',
    company: 'Fujitsu Systems Global Solutions Management Sdn. Bhd.',
    location: 'Federal Territory of Kuala Lumpur',
    period: 'Jul 2021 - Aug 2022',
    start: '2021-07',
    summary: 'Developed enterprise and internal applications and mentored engineers.',
    highlights: [
      'Contributed to a centralised point-of-sale system in C# for an enterprise project in Japan.',
      'Developed internal sprint management and project tracking applications using Angular, Spring Boot and VBA.',
      'Onboarded new employees and mentored trainees in software development, testing and technical documentation.',
      'Applied Agile and Scrum practices to plan sprints, coordinate development and improve delivery.',
    ],
    skills: ['C#', 'Angular', 'Spring Boot', 'VBA', 'Agile', 'Scrum'],
  },
  {
    role: 'IT Business Analyst (Platform Developer)',
    company: 'Daikin Malaysia Sdn. Bhd.',
    location: 'Sungai Buloh, Selangor Darul Ehsan',
    period: 'Sep 2020 - Jun 2021',
    start: '2020-09',
    summary: 'Automated departmental workflows and coordinated work on IoT mobile applications and service reporting.',
    highlights: [
      'Developed internal workflow applications using Webparts360 to digitise departmental processes.',
      'Coordinated capital expenditure (CAPEX) requests for an IoT mobile application and worked with Daikin and Acson teams on service reporting workflows.',
      'Tested mobile applications and service reporting systems to verify functionality against business requirements.',
    ],
    skills: ['Webparts360', 'Workflow Automation', 'IoT', 'Functional Testing', 'Quality Assurance'],
  },
] as const;

export const skillGroups = [
  ['Frontend, Web & Mobile Development', 'HTML, CSS, JavaScript, Bootstrap, Angular, Astro, Tailwind CSS, WebNative, Cross-Platform Mobile Development (Android/iOS), Capacitor'],
  ['Backend & Programming', 'PHP, Laravel, Java, Spring Boot, C#, .NET, ASP.NET Core, Python, VBA'],
  ['Cloud & Data Engineering', 'SQL, MySQL, PostgreSQL, ETL Development, AWS Redshift, AWS S3, AWS Lake Formation, AWS Glue, AWS EC2'],
  ['Analytics & Business Intelligence', 'Tableau, Qlik Sense, Power BI, Dashboard Development and Migration'],
  ['DevOps, Platforms & Automation', 'Git, GitHub, GitLab, Azure DevOps, Linux, Workflow Automation, Webparts360, Microsoft Power Apps'],
  ['Delivery, Testing & Specialised Experience', 'Agile/Scrum, Playwright, PHPUnit, System Testing and Quality Assurance, AI Integration, IoT Development, Healthcare Systems Development'],
] as const;

export const education = [
  {
    qualification: 'Bachelor of Computer Science (Software Engineering) with Honors',
    institution: 'Universiti Malaysia Pahang Al-Sultan Abdullah (UMPSA)',
    period: 'GRADUATED // 2020',
  },
] as const;

export const undergraduateThesis = {
  title: 'Naturel Kiss Online Shopping (NKOS)',
  label: 'FINAL YEAR PROJECT // 2019',
  summary: 'Designed and developed an Android e-commerce prototype using Java and Rapid Application Development, then validated its core purchasing flows through UAT.',
  technologies: ['JAVA', 'ANDROID STUDIO', 'RAD', 'UAT'],
  repositoryUrl: 'https://umpir.ump.edu.my/id/eprint/26655/',
  pdfUrl: 'https://umpir.ump.edu.my/id/eprint/26655/1/Naturel%20kiss%20online%20shopping%20%28NKOS%29.pdf',
  catalogueUrl: 'https://neuseal.mod.gov.my/neuseal/Record/ump-26655',
} as const;

export const certifications = [
  { title: 'AWS: Storage and Data Management', issuer: 'LinkedIn', date: 'May 2023', datetime: '2023-05' },
  { title: 'Qlik Sense Essential Training', issuer: 'LinkedIn', date: 'May 2023', datetime: '2023-05' },
  { title: 'Python Essential Training', issuer: 'LinkedIn', date: 'May 2023', datetime: '2023-05' },
  { title: 'Professional Scrum Master I', issuer: 'Scrum.org', date: 'Oct 2023', datetime: '2023-10' },
  { title: 'Power BI Essential Training', issuer: 'LinkedIn', date: 'Jun 2024', datetime: '2024-06' },
  { title: 'Azure Administration Essential Training', issuer: 'LinkedIn', date: 'Jun 2024', datetime: '2024-06' },
  { title: 'Tableau 2024.1: Essential Training', issuer: 'LinkedIn', date: 'Jun 2024', datetime: '2024-06' },
  { title: 'AWS Knowledge: Cloud Essentials', issuer: 'Amazon Web Services', date: 'Nov 2024', datetime: '2024-11' },
  { title: 'AWS Partner: Security Essentials (Technical)', issuer: 'Amazon Web Services', date: 'Nov 2024', datetime: '2024-11' },
  { title: 'AWS Partner: Security Best Practices (Technical)', issuer: 'Amazon Web Services', date: 'Nov 2024', datetime: '2024-11' },
] as const;

export const awards = [
  ['Fujitsu Certificate of Excellence', 'Outstanding performance and contributions in FY2023.'],
  ['Fujitsu Best Performer Award', 'Outstanding project contributions in Q2 FY2023.'],
  ['Fujitsu Best Project Award', 'Best Project in Q2 FY2023.'],
  ['Fujitsu Best Project Award', 'Best Project in Q2 FY2022.'],
  ['Fujitsu STARS Silver Award', 'Commitment and contributions to the organization.'],
  ['CITREx 2020 Silver Medal', 'Naturel Kiss Online Shopping mobile application system.'],
  ['Deputy Vice-Chancellor Special Award', 'Outstanding co-curricular and student-leadership achievements at UMPSA.'],
  ["Dean's List Award", 'Academic excellence in Semester 2, Session 2016/2017.'],
  ['iCE-CInno 2016 Bronze Medal', 'E-Aduan hygiene complaint system for UMPSA residential-college cafeterias.'],
] as const;

export const leadership = [
  ['President, Student Representative Council - UMPSA', 'Represented and advocated for student welfare and campus initiatives, 2017-2018.'],
  ['Third Vice-President, National Student Consultative Council', "Supported student welfare initiatives across Malaysia's East Coast region, 2017-2018."],
  ['Head of Volunteers - MASUM Sports Carnival', 'Led volunteer activities for the 2019 university sports carnival.'],
  ['Director - National Kokuria Carnival', 'Directed the national program in 2018.'],
  ['Director - SRC International Community Service Program', 'Led the 2018 international program in Indonesia.'],
  ['Safety & Health Coordinator - UMPSA', 'Coordinated university safety and health initiatives from 2017 to 2019.'],
  ['Vice-Secretary - Student Representative Committee', 'Served the student body at Kelantan Matriculation College in 2014/2015.'],
  ['Vice-President - Indoor Game Club', 'Helped lead student club activities at SMK Bandar Baru Sungai Buloh in 2013.'],
] as const;
