import type { SocialProfile } from "@/features/portfolio/types/social-links"

/**
 * Keyed registry of social profiles — the single source of truth. Icons are
 * bound separately in `social-link-icons.tsx` (keyed by the same `SocialName`).
 */
export const SOCIAL = {
  linkedin: {
    title: "LinkedIn",
    handle: "zyanalthaf",
    href: "https://linkedin.com/in/zyanalthaf",
    sameAs: true,
  },
  instagram: {
    title: "Instagram",
    handle: "zyan.althaf",
    href: "https://www.instagram.com/zyan.althaf/",
    sameAs: true,
  },
  facebook: {
    title: "Facebook",
    handle: "Muhammed Althaf",
    href: "https://www.facebook.com/profile.php?id=61586073146913",
    sameAs: true,
  },
  github: {
    title: "GitHub",
    handle: "althaf-zyan",
    href: "https://github.com/althaf-zyan",
    sameAs: true,
  },
  whatsapp: {
    title: "WhatsApp",
    handle: "+973 3311 8352",
    href: "https://wa.me/97333118352",
  },
} satisfies Record<string, SocialProfile>

export type SocialName = keyof typeof SOCIAL

export type SocialLink = SocialProfile & { name: SocialName }

export const SOCIAL_LINKS: SocialLink[] = (
  Object.entries(SOCIAL) as [SocialName, SocialProfile][]
).map(([name, profile]) => ({ name, ...profile }))
