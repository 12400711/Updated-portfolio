import type { SkillGroup } from '../types'
export const skillGroups: SkillGroup[] = [
  { title: 'Frontend', icon: 'frontend', blurb: 'Interfaces, state and styling.', items: ['React.js', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'React Router'] },
  { title: 'Development Tools', icon: 'tools', blurb: 'Day-to-day workflow.', items: ['Git', 'GitHub', 'Vite', 'VS Code', 'Figma'] },
  { title: 'Programming', icon: 'code', blurb: 'Computer science foundations.', items: ['C++', 'Python', 'Java'] },
  { title: 'Other', icon: 'practice', blurb: 'How I build.', items: ['REST API Integration', 'Responsive Web Design', 'Component-Based Architecture', 'Local Storage', 'Basic Software Testing'] },
]
