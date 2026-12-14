import type { Project } from '../types'
// Edit liveUrl / githubUrl when links change. null renders a "coming soon" state instead of a dead link.
export const projects: Project[] = [
  {
    id: 'leukemia-risk', visual: 'dashboard', kicker: 'Graduation project · Team · In progress',
    title: 'AI-Powered Leukemia Future Risk Prediction Dashboard',
    context: 'University graduation project (currently in development)', team: 'Cross-functional: frontend, backend and AI/ML members', role: 'Frontend Developer',
    overview: 'A collaborative graduation project, currently in active development, focused on predicting future leukemia risk using historical patient data and machine learning techniques. The platform aims to help healthcare professionals explore patient risk patterns through an interactive dashboard.',
    note: 'Work in progress. Focused on future-risk prediction, not medical diagnosis.',
    contribution: ['Frontend development', 'React and TypeScript implementation', 'Dashboard UI architecture', 'Reusable components', 'Data visualization integration', 'Collaboration with backend and AI team members'],
    groups: [
      { title: 'Interface & architecture', items: ['Dashboard UI architecture', 'Reusable components', 'React and TypeScript implementation'] },
      { title: 'Data & integration', items: ['Data visualization integration', 'Machine learning integration with the AI team output'] },
      { title: 'Collaboration', items: ['Working with backend and AI team members'] },
    ],
    collaboration: [
      { who: 'AI / ML members', what: 'Risk prediction from historical patient data' },
      { who: 'Backend members', what: 'Serving data to the application' },
      { who: 'Moheb (Frontend)', what: 'Interactive dashboard for exploring risk patterns' },
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Data Visualization', 'Machine Learning Integration'],
    liveUrl: null, githubUrl: null,
  },
  {
    id: 'ecommerce', visual: 'store', kicker: 'DEPI training · Team of four',
    title: 'E-commerce Web Application',
    context: 'DEPI training program', team: 'Four members, Moheb as Team Leader', role: 'Team Leader & Frontend Developer',
    overview: 'A collaborative e-commerce application developed during the DEPI training program, inspired by modern online shopping platforms.',
    contribution: ['Team Leader in a four-member team', 'Frontend development using HTML, CSS, and JavaScript', 'Authentication interface', 'Form validation using regular expressions', 'API integration', 'Collaborative development and code organization'],
    groups: [
      { title: 'Leadership', items: ['Team Leader in a four-member team', 'Collaborative development and code organization'] },
      { title: 'Frontend', items: ['HTML, CSS and JavaScript interface', 'Authentication interface'] },
      { title: 'Quality & integration', items: ['Form validation using regular expressions', 'API integration'] },
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'REST APIs'],
    liveUrl: 'https://12400711.github.io/mini-amazon/', githubUrl: 'https://github.com/12400711/mini-amazon',
  },
  {
    id: 'sms', visual: 'components', kicker: 'DEPI training program · Team of three',
    title: 'Student Management System (SMS)',
    context: 'DEPI training program', team: 'Three members: Moheb, Adham Sharkawy and Habiba Hussien', role: 'Front-End React Developer',
    overview: 'A responsive single-page React application designed to streamline institutional workflows, bringing student registration, course tracking, daily attendance, faculty coordination and growth analytics into one secure portal. The team divided the modules for parallel development and smooth integration.',
    contribution: ['Students Registry with full CRUD', 'Robust client-side validation', 'Sorting, filtering and search', 'Teachers Registry'],
    groups: [
      { title: 'Students Registry', items: ['Full CRUD directory', 'Robust client-side validation', 'Sorting, filtering and search options'] },
      { title: 'Teachers Registry', items: ['Directory tracking staff experience', 'Assigned subjects and active departments'] },
      { title: 'Collaboration', items: ['Modules divided across the team for parallel development', 'Integrating features with teammates’ modules'] },
    ],
    collaboration: [
      { who: 'Adham Sharkawy', what: 'Dashboard charts, attendance tracker, API layer and global state' },
      { who: 'Habiba Hussien', what: 'Courses catalog, settings panel and administrator login' },
      { who: 'Moheb (Frontend)', what: 'Students and Teachers registries' },
    ],
    features: [
      'Students and teachers registries',
      'Dynamic dashboard with student growth and subject distribution charts',
      'Daily attendance tracking (Present, Absent, Late)',
      'Courses catalog with enrollment volumes and durations',
      'Settings panel and secure administrator login',
    ],
    tech: ['React', 'Context API', 'React Router', 'Bootstrap', 'Recharts / Chart.js'],
    liveUrl: 'https://depi-projectt.vercel.app/dashboard', githubUrl: 'https://github.com/12400711/online-system-for-courses-center---DEPI-',
  },
]