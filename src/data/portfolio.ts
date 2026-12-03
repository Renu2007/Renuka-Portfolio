export interface NavItem {
  label: string;
  href: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  techTags: string[];
  description: string;
  githubUrl: string;
  repositoryLabel: string;
  liveUrl?: string;
  imageSrc: string;
  imageAlt: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  details?: string;
  verificationUrl?: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href?: string;
  isPlaceholder: boolean;
  helperText: string;
}

// Edit this single placeholder once you are ready to publish your contact email.
export const CONTACT_EMAIL_PLACEHOLDER = 'your-email@example.com';

export const HERO_ROLES = [
  'B.Tech CSE (AIML) Student',
  'Aspiring AI Engineer',
  'Web Developer',
] as const;

export const PORTFOLIO_DATA = {
  personal: {
    name: 'Renuka M.',
    shortTitle: 'Computer Science & Engineering (AIML)',
    academicStanding: 'Second Year',
    degree: 'B.Tech in Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
    degreeShort: 'B.Tech in Computer Science and Engineering (AIML)',
    university: 'REVA University',
    location: 'Bengaluru, Karnataka, India',
    careerGoal: 'To become an AI Engineer and develop useful technology solutions.',
    professionalProfile:
      'B.Tech CSE student specializing in Artificial Intelligence and Machine Learning. Experienced in developing web applications and working with programming languages, databases and modern development tools. Interested in improving technical knowledge through practical projects and learning new technologies.',
    githubProfileUrl: 'https://github.com/Renu2007',
    githubHandle: 'github.com/Renu2007',
    linkedinProfileUrl: 'https://www.linkedin.com/in/renuka-m-753182446/',
    linkedinHandle: 'linkedin.com/in/renuka-m-753182446',
    livePortfolioUrl: 'https://portfolio-tned.vercel.app',
    emailPlaceholder: CONTACT_EMAIL_PLACEHOLDER,
    heroHeadline: 'Building intelligent systems and modern web software.',
    heroWelcome:
      'I am Renuka M., a second-year B.Tech Computer Science and Engineering (Artificial Intelligence and Machine Learning) student at REVA University, Bengaluru, Karnataka, India. My career goal is to become an AI Engineer and develop useful technology solutions.',
  },
  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Education', href: '#education' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certificates', href: '#certificates' },
    { label: 'Resume', href: '#resume' },
  ] as NavItem[],
  heroSummaryStrip: [
    { label: 'Degree Program', value: 'B.Tech CSE (AIML)' },
    { label: 'Institution', value: 'REVA University, Bengaluru' },
    { label: 'Academic Year', value: 'Second Year' },
    { label: 'Career Goal', value: 'Aspiring AI Engineer' },
  ],
  about: {
    paragraphs: [
      'I am Renuka M., a second-year student pursuing a B.Tech in Computer Science and Engineering (Artificial Intelligence and Machine Learning) at REVA University, Bengaluru, Karnataka, India.',
      'My career goal is to become an AI Engineer and develop useful technology solutions. I enjoy building practical full-stack web applications and strengthening my foundations in programming languages, databases, and modern development tools.',
    ],
    focusAreas: [
      {
        title: 'Career Goal',
        detail: 'To become an AI Engineer and develop useful technology solutions.',
      },
      {
        title: 'Academic Program',
        detail:
          'B.Tech in Computer Science and Engineering (Artificial Intelligence and Machine Learning), Second Year at REVA University.',
      },
      {
        title: 'Core Technologies',
        detail:
          'C, Python, JavaScript, TypeScript, HTML, CSS, React, SQL, MongoDB, Supabase, Git, GitHub, VS Code, Google AI Studio, Google Antigravity, Vercel, and Render.',
      },
    ],
  },
  education: {
    degree: 'B.Tech in Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
    degreeResume: 'B.Tech in Computer Science and Engineering (AIML)',
    institution: 'REVA University',
    city: 'Bengaluru, Karnataka, India',
    status: 'Second Year',
    specialization: 'Artificial Intelligence & Machine Learning',
    summary:
      'Second-year undergraduate engineering student in Computer Science and Engineering specializing in Artificial Intelligence and Machine Learning at REVA University, Bengaluru, Karnataka, India.',
  },
  skillGroups: [
    {
      id: 'programming',
      category: 'Programming',
      items: ['C', 'Python', 'JavaScript'],
    },
    {
      id: 'web-development',
      category: 'Web Development',
      items: ['HTML', 'CSS', 'React', 'TypeScript'],
    },
    {
      id: 'database',
      category: 'Database',
      items: ['SQL', 'MongoDB', 'Supabase'],
    },
    {
      id: 'tools',
      category: 'Tools',
      items: ['Git', 'GitHub', 'VS Code', 'Google AI Studio', 'Google Antigravity'],
    },
    {
      id: 'deployment',
      category: 'Deployment',
      items: ['Vercel', 'Render'],
    },
  ] as SkillGroup[],
  projects: [
    {
      id: 'blogspace',
      title: 'BlogSpace',
      category: 'Full-Stack Blogging Application',
      techTags: ['MongoDB', 'JWT', 'CRUD', 'Render'],
      description:
        'Full-stack blogging application with user registration and login, CRUD operations for blogs, MongoDB database, JWT authentication, backend deployed on Render.',
      githubUrl: 'https://github.com/Renu2007/blogspace',
      repositoryLabel: 'Renu2007/blogspace',
      imageSrc: '/src/assets/images/project_blogspace_preview_1796274510901.jpg',
      imageAlt: 'Studio visualization representing BlogSpace full-stack blogging application',
    },
    {
      id: 'cleartask',
      title: 'ClearTask',
      category: 'Task Management Application',
      techTags: ['React', 'Supabase', 'Authentication'],
      description:
        'Task management application built with React and Supabase, with user authentication, task creation and completion, and a dashboard showing total and completed tasks.',
      githubUrl: 'https://github.com/Renu2007/ClearTask',
      repositoryLabel: 'Renu2007/ClearTask',
      imageSrc: '/src/assets/images/project_cleartask_preview_1796272368246.jpg',
      imageAlt: 'Studio visualization representing ClearTask task management application',
    },
    {
      id: 'personal-portfolio',
      title: 'Personal Portfolio',
      category: 'Responsive Portfolio Website',
      techTags: ['React', 'TypeScript', 'Three.js', 'Vercel'],
      description:
        'Responsive portfolio website showcasing my profile, skills and projects.',
      githubUrl: 'https://github.com/Renu2007/__portfolio',
      repositoryLabel: 'Renu2007/__portfolio',
      liveUrl: 'https://portfolio-tned.vercel.app',
      imageSrc: '/src/assets/images/project_portfolio_preview_1796274510512.jpg',
      imageAlt: 'Studio visualization representing Personal Portfolio website',
    },
  ] as ProjectItem[],
  certifications: [
    {
      id: 'ibm-python-101',
      title: 'Python 101 for Data Science',
      issuer: 'IBM SkillsBuild',
      date: 'April 26, 2026',
      details: 'Course Code: PY0101EN · Cognitive Class',
      verificationUrl:
        'https://courses.skillsbuild.skillsnetwork.site/certificates/d22db417ce224f108d071c651e0b214c',
      imageSrc: '/assets/certificates/ibm_python_101.jpg',
      imageAlt: 'IBM SkillsBuild Python 101 for Data Science certificate issued to Renuka M',
    },
    {
      id: 'ibm-data-analysis',
      title: 'Data Analysis with Python',
      issuer: 'IBM SkillsBuild',
      date: 'April 26, 2026',
      details: 'Course Code: DA0101EN',
      verificationUrl:
        'https://courses.skillsbuild.skillsnetwork.site/certificates/4d486fc1b7944631b6e09fd8d6ddc9db',
      imageSrc: '/assets/certificates/ibm_data_analysis_python.jpg',
      imageAlt: 'IBM SkillsBuild Data Analysis with Python certificate issued to Renuka M',
    },
    {
      id: 'ibm-data-visualization',
      title: 'Data Visualization with Python',
      issuer: 'IBM SkillsBuild',
      date: 'May 1, 2026',
      details: 'Course Code: DV0101EN',
      verificationUrl:
        'https://courses.skillsbuild.skillsnetwork.site/certificates/10b26c3631b646389a913a1f747cc466',
      imageSrc: '/assets/certificates/ibm_data_visualization_python.jpg',
      imageAlt: 'IBM SkillsBuild Data Visualization with Python certificate issued to Renuka M',
    },
    {
      id: 'wadhwani-ignite-india',
      title: 'Ignite India 5.0 (Certificate of Program Completion)',
      issuer: 'Wadhwani Foundation',
      date: 'January 05, 2026',
      details: '42 hours of training',
      imageSrc: '/assets/certificates/wadhwani_ignite_india.jpg',
      imageAlt:
        'Wadhwani Foundation Ignite India 5.0 Certificate of Program Completion issued to Renuka M',
    },
    {
      id: 'udemy-dsa-python',
      title: 'The Complete Data Structures and Algorithms Course in Python',
      issuer: 'Udemy',
      date: 'Nov. 19, 2026',
      details: 'Instructor: Elshad Karimov · 46.5 total hours · Issued to: Renu Natekar',
      verificationUrl: 'https://ude.my/UC-61fa1aa9-2aef-457b-96d3-5cde53d25b9f',
      imageSrc: '/assets/certificates/udemy_dsa_python.jpg',
      imageAlt:
        'Udemy Certificate of Completion for The Complete Data Structures and Algorithms Course in Python issued to Renu Natekar',
    },
  ] as CertificateItem[],
  resume: {
    fileName: 'Renuka_M_Resume.pdf',
    note: 'ATS-friendly one-page A4 resume with selectable text, synchronized with the portfolio sections.',
  },
  contact: {
    intro:
      'Connect with me on GitHub or LinkedIn for software engineering, AI/ML learning, and project collaborations. Update the editable email placeholder in src/data/portfolio.ts when ready.',
    channels: [
      {
        id: 'email',
        label: 'Email Address',
        value: CONTACT_EMAIL_PLACEHOLDER,
        isPlaceholder: true,
        helperText: 'Editable placeholder — update CONTACT_EMAIL_PLACEHOLDER in src/data/portfolio.ts.',
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'https://github.com/Renu2007',
        href: 'https://github.com/Renu2007',
        isPlaceholder: false,
        helperText: 'View repositories including BlogSpace, ClearTask, and Personal Portfolio.',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'https://www.linkedin.com/in/renuka-m-753182446/',
        href: 'https://www.linkedin.com/in/renuka-m-753182446/',
        isPlaceholder: false,
        helperText: 'Connect on LinkedIn.',
      },
      {
        id: 'location',
        label: 'Location',
        value: 'REVA University, Bengaluru, Karnataka, India',
        isPlaceholder: false,
        helperText: 'Bengaluru, Karnataka, India',
      },
    ] as ContactChannel[],
  },
} as const;
