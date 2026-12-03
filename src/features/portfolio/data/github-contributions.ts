import "server-only"

import { GITHUB_USERNAME } from "@/config/site"
import { getCachedContributions } from "@/registry/components/github-contributions/lib/get-cached-contributions"

export function getGitHubContributions() {
  if (!GITHUB_USERNAME) return Promise.resolve([])
  return getCachedContributions(GITHUB_USERNAME)
}
