import { access, mkdir, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { GithubRepo } from '../app/types/project.ts'

interface GithubApiRepo {
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  topics?: string[]
  stargazers_count: number
  pushed_at: string
  fork: boolean
  archived: boolean
}

const user = process.env.GITHUB_USER || 'JelsonJr'
const topic = process.env.PORTFOLIO_TOPIC || 'portfolio'
const token = process.env.GITHUB_TOKEN
const outputPath = fileURLToPath(new URL('../data/github.generated.json', import.meta.url))

function buildHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'portfolio-github-sync',
  }
  if (token) headers.Authorization = `Bearer ${token}`
  return headers
}

async function fetchRepos(): Promise<GithubApiRepo[]> {
  const url = `https://api.github.com/users/${encodeURIComponent(user)}/repos?per_page=100&type=owner&sort=pushed`
  const response = await fetch(url, { headers: buildHeaders() })
  if (!response.ok) throw new Error(`GitHub respondeu ${response.status} ${response.statusText}`)
  return (await response.json()) as GithubApiRepo[]
}

function isPortfolioRepo(repo: GithubApiRepo): boolean {
  return !repo.fork && !repo.archived && (repo.topics ?? []).includes(topic)
}

function toPortfolioRepo(repo: GithubApiRepo): GithubRepo {
  return {
    name: repo.name,
    description: repo.description,
    repoUrl: repo.html_url,
    homepage: repo.homepage || null,
    language: repo.language,
    topics: (repo.topics ?? []).filter((name) => name !== topic),
    stars: repo.stargazers_count,
    pushedAt: repo.pushed_at,
  }
}

async function fileExists(path: string): Promise<boolean> {
  try {
    await access(path)
    return true
  } catch {
    return false
  }
}

async function saveRepos(repos: GithubRepo[]): Promise<void> {
  await mkdir(dirname(outputPath), { recursive: true })
  await writeFile(outputPath, `${JSON.stringify(repos, null, 2)}\n`)
}

async function sync(): Promise<void> {
  try {
    const repos = (await fetchRepos()).filter(isPortfolioRepo).map(toPortfolioRepo)
    await saveRepos(repos)
    console.info(`github:sync: ${repos.length} repositório(s) de ${user} com o tópico "${topic}".`)
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error)
    if (await fileExists(outputPath)) {
      console.warn(`github:sync: falha ao consultar o GitHub (${reason}). Mantendo o arquivo anterior.`)
      return
    }
    console.error(`github:sync: falha ao consultar o GitHub (${reason}) e não há arquivo anterior.`)
    process.exitCode = 1
  }
}

await sync()
