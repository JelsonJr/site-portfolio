import type { IconName } from '~/utils/icons'

export interface UiContent {
  brandMark: string
  skipLink: string
  mainNavigation: string
  openMenu: string
  closeMenu: string
  enableDarkMode: string
  enableLightMode: string
  requestQuote: string
}

export interface LinkLabels {
  email: string
  whatsapp: string
  linkedin: string
  github: string
}

export interface HeroContent {
  greeting: string
  title: string
  highlight: string
  intro: string
  viewProjects: string
  resume: string
  proofs: string[]
  availability: string
  photoAlt: string
  photoPlaceholder: string
  avatarPlaceholder: string
}

export interface TechCategory {
  label: string
  items: string[]
}

export interface TechStack {
  title: string
  primary: TechCategory
  secondary: TechCategory
}

export interface SectionIntro {
  title: string
  subtitle: string
}

export interface ProjectsContent extends SectionIntro {
  episodePrefix: string
  githubLink: string
  viewCode: string
  openApp: string
  privateLabel: string
}

export interface Experience {
  period: string
  role: string
  organization: string
  description: string
}

export interface ExperienceContent extends SectionIntro {
  resume: string
  items: Experience[]
}

export interface Service {
  icon: IconName
  title: string
  description: string
}

export interface ProcessStep {
  title: string
  description: string
}

export interface ServicesContent extends SectionIntro {
  items: Service[]
  processTitle: string
  process: ProcessStep[]
}

export interface Testimonial {
  quote: string
  author: string
  role: string
}

export interface TestimonialsContent {
  title: string
  items: Testimonial[]
}

export interface ContactFormContent {
  label: string
  fields: {
    name: string
    email: string
    projectType: string
    message: string
    trap: string
  }
  messageHint: string
  messagePlaceholder: string
  projectTypes: string[]
  submit: string
  subjectPrefix: string
  status: {
    sending: string
    sent: string
    error: string
    mailto: string
  }
}

export interface ContactContent {
  title: string
  text: string
  form: ContactFormContent
}

export interface FooterContent {
  continues: string
  socialLabel: string
}

export interface ErrorMessage {
  title: string
  text: string
}

export interface ErrorPageContent {
  label: string
  notFound: ErrorMessage
  unexpected: ErrorMessage
  backHome: string
}

export interface PostalAddress {
  locality: string
  region: string
  country: string
}

export interface SeoContent {
  title: string
  description: string
  shareImageAlt: string
  alumniOf: string
  address: PostalAddress
}

export interface ContactLink {
  label: string
  href: string
  icon: IconName
}
