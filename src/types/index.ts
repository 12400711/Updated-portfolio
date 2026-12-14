export interface Project {
  id: string; title: string; kicker: string; overview: string
  contribution: string[]; tech: string[]
  liveUrl: string | null; githubUrl: string | null
  note?: string; visual: 'dashboard' | 'store' | 'components'
  // Case-study details
  context: string; team: string; role: string
  groups: { title: string; items: string[] }[]
  collaboration?: { who: string; what: string }[]
  // Optional: rendered only when filled in with real information
  features?: string[]; challenges?: string[]; outcome?: string
}
export interface SkillGroup { title: string; blurb: string; icon: 'frontend' | 'tools' | 'code' | 'practice'; items: string[] }
export interface TimelineItem { kind: 'Education' | 'Training'; title: string; org: string; place?: string; period: string; detail?: string }
