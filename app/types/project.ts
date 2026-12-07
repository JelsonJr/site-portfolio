export interface GithubRepo {
  name: string
  description: string | null
  repoUrl: string
  homepage: string | null
  language: string | null
  topics: string[]
  stars: number
  pushedAt: string
}

export interface FeaturedProjectEntry {
  repo: string
  title: string
  episode: number
  label: string
  summary: string
  stack: string[]
  slug: string
}

export interface PrivateProject {
  title: string
  summary: string
  stack: string[]
  slug: string
}

export interface ProjectCuration {
  featured: FeaturedProjectEntry[]
  private: PrivateProject[]
}

export interface Project {
  slug: string
  title: string
  episode: number
  label: string | null
  summary: string
  stack: string[]
  repoUrl: string
  homepage: string | null
}

export type ProjectTone = 'accent' | 'alt' | 'dark'
