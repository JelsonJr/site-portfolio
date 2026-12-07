import githubRepos from '~~/data/github.generated.json'
import curation from '~~/data/projects.json'
import type { FeaturedProjectEntry, GithubRepo, PrivateProject, Project, ProjectCuration } from '~/types'

interface RepoWithEntry {
  repo: GithubRepo
  entry: FeaturedProjectEntry | undefined
}

const repos: GithubRepo[] = githubRepos
const { featured, private: privateEntries }: ProjectCuration = curation

function findEntry(repo: GithubRepo): FeaturedProjectEntry | undefined {
  const name = repo.name.toLowerCase()
  return featured.find((entry) => entry.repo.toLowerCase() === name)
}

function compareByEpisodeThenPush(a: RepoWithEntry, b: RepoWithEntry): number {
  const episodeA = a.entry?.episode ?? Number.MAX_SAFE_INTEGER
  const episodeB = b.entry?.episode ?? Number.MAX_SAFE_INTEGER
  return episodeA - episodeB || Date.parse(b.repo.pushedAt) - Date.parse(a.repo.pushedAt)
}

function formatRepoName(name: string): string {
  const words = name.replace(/[-_]+/g, ' ').trim()
  return words.charAt(0).toUpperCase() + words.slice(1)
}

function fromCuration(repo: GithubRepo, entry: FeaturedProjectEntry): Project {
  return {
    slug: entry.slug,
    title: entry.title,
    episode: entry.episode,
    label: entry.label,
    summary: entry.summary,
    stack: entry.stack,
    repoUrl: repo.repoUrl,
    homepage: repo.homepage,
  }
}

function fromGithub(repo: GithubRepo, episode: number): Project {
  return {
    slug: repo.name.toLowerCase(),
    title: formatRepoName(repo.name),
    episode,
    label: repo.language,
    summary: repo.description ?? '',
    stack: repo.topics,
    repoUrl: repo.repoUrl,
    homepage: repo.homepage,
  }
}

function toProject({ repo, entry }: RepoWithEntry, index: number): Project {
  return entry ? fromCuration(repo, entry) : fromGithub(repo, index + 1)
}

export function useProjects(): { projects: Project[]; privateProjects: PrivateProject[] } {
  const projects = repos
    .map((repo) => ({ repo, entry: findEntry(repo) }))
    .sort(compareByEpisodeThenPush)
    .map(toProject)

  return { projects, privateProjects: privateEntries }
}
