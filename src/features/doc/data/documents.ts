import { cache } from "react"
import matter from "gray-matter"

import { DOC_SOURCES } from "@/features/doc/content/docs.generated"
import type { Doc, DocMetadata } from "@/features/doc/types/document"

/**
 * Docs come from a module generated at build time (scripts/gen-docs.mjs), not
 * from disk: the site also runs on Cloudflare Workers, which have no file
 * system. The content subfolder is the doc's category.
 */
function getMDXData(): Doc[] {
  return DOC_SOURCES.map(({ category, slug, raw }) => {
    const file = matter(raw)
    return {
      metadata: { ...(file.data as DocMetadata), category },
      slug,
      content: file.content,
    }
  })
}

export const getAllDocs = cache(() => {
  return getMDXData().sort((a, b) => {
    if (a.metadata.pinned && !b.metadata.pinned) return -1
    if (!a.metadata.pinned && b.metadata.pinned) return 1

    return (
      new Date(b.metadata.createdAt).getTime() -
      new Date(a.metadata.createdAt).getTime()
    )
  })
})

export function getDocBySlug(slug: string) {
  return getAllDocs().find((doc) => doc.slug === slug)
}

export function getDocsByCategory(category: string) {
  return getAllDocs().filter((doc) => doc.metadata?.category === category)
}

/** Category derived from the doc's content subfolder. */
export const BLOG_CATEGORY = "blog"

/** Blog posts — docs under the `blog/` content folder. */
export function getBlogPosts() {
  return getDocsByCategory(BLOG_CATEGORY)
}

export function findNeighbour(docs: Doc[], slug: string) {
  const len = docs.length

  for (let i = 0; i < len; ++i) {
    if (docs[i].slug === slug) {
      return {
        previous: i > 0 ? docs[i - 1] : null,
        next: i < len - 1 ? docs[i + 1] : null,
      }
    }
  }

  return { previous: null, next: null }
}
