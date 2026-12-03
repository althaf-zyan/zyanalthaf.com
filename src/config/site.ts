import { USER } from "@/features/portfolio/data/user"

export { MAIN_NAV, MOBILE_NAV } from "./navigation"

/**
 * The published origin, without protocol. Single place to change when the
 * deployment target is settled; `.env.local` overrides the dev origin through
 * `NEXT_PUBLIC_APP_URL`, and production should set that variable too.
 *
 * Change this when a custom domain is attached — the Vercel project URL is
 * only the default.
 */
export const SITE_DOMAIN = "zyanalthaf.com"

export const SITE_INFO = {
  name: USER.displayName,
  url: process.env.NEXT_PUBLIC_APP_URL || `https://${SITE_DOMAIN}`,
  ogImage: USER.ogImage,
  description: USER.bio,
  keywords: USER.keywords,
}

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#09090b",
}

/**
 * No X account yet. The `twitter.site` / `twitter.creator` metadata fields are
 * optional, so pages can keep passing this through and Next simply omits them.
 * Once `SOCIAL.x` is back on, point this at `SOCIAL.x.handle`.
 */
export const X_HANDLE: string | undefined = undefined

export const GITHUB_USERNAME: string = "althaf-zyan"
/**
 * `owner/name` of this site's repo. The header star button and the footer
 * source link stay hidden while it is "" (set it once the site is pushed).
 */
export const SOURCE_CODE_GITHUB_REPO: string = ""
export const SOURCE_CODE_GITHUB_URL = SOURCE_CODE_GITHUB_REPO
  ? `https://github.com/${SOURCE_CODE_GITHUB_REPO}`
  : ""

export const SPONSORSHIP_URL = ""

export const UTM_PARAMS = {
  utm_source: SITE_DOMAIN,
}
