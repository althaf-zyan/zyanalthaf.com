import { BookmarkCategory, type Bookmark } from "./types"

/**
 * Tools, courses and references I use for ads, SEO, content and automation.
 * Collection dates were never recorded, so `bookmarkedAt` is left off.
 */
export const BOOKMARKS: Bookmark[] = [
  // Paid ads
  {
    title: "Meta Ad Library",
    url: "https://www.facebook.com/ads/library/",
    category: BookmarkCategory.REFERENCE,
    why: "Every ad running on Facebook and Instagram. I check what competitors run before I write a single ad.",
  },
  {
    title: "Meta Blueprint",
    url: "https://www.facebook.com/business/learn",
    category: BookmarkCategory.COURSE,
    why: "Meta's own free courses on ads, targeting and measurement.",
  },
  {
    title: "Google Skillshop",
    url: "https://skillshop.withgoogle.com/",
    category: BookmarkCategory.COURSE,
    why: "Free Google Ads and Analytics training, with certifications at the end.",
  },
  {
    title: "Google Keyword Planner",
    url: "https://ads.google.com/home/tools/keyword-planner/",
    category: BookmarkCategory.SOFTWARE,
    why: "Search volumes and bid ranges, straight from Google. Where every SEO and PPC plan starts.",
  },
  {
    title: "Jon Loomer",
    url: "https://www.jonloomer.com/",
    category: BookmarkCategory.ARTICLE,
    why: "Detailed, tested writing on how Meta Ads actually behave.",
  },

  // SEO
  {
    title: "Google SEO Starter Guide",
    url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
    category: BookmarkCategory.REFERENCE,
    why: "Google's own basics. Shorter and more honest than most SEO courses.",
  },
  {
    title: "Google Search Console",
    url: "https://search.google.com/search-console",
    category: BookmarkCategory.SOFTWARE,
    why: "What people searched before they found the site, and which pages need work.",
  },
  {
    title: "Google Business Profile Help",
    url: "https://support.google.com/business/",
    category: BookmarkCategory.REFERENCE,
    why: "The rules for local listings. Half of local SEO is getting this right.",
  },
  {
    title: "Rank Math Knowledge Base",
    url: "https://rankmath.com/kb/",
    category: BookmarkCategory.REFERENCE,
    why: "Setup guides for the WordPress SEO plugin I use on client sites.",
  },
  {
    title: "Ahrefs Blog",
    url: "https://ahrefs.com/blog/",
    category: BookmarkCategory.ARTICLE,
    why: "Practical SEO and keyword research, backed by their own data.",
  },
  {
    title: "Search Engine Land",
    url: "https://searchengineland.com/",
    category: BookmarkCategory.ARTICLE,
    why: "Where I read about Google updates and AI search the week they happen.",
  },

  // Content and research
  {
    title: "Canva",
    url: "https://www.canva.com/",
    category: BookmarkCategory.SOFTWARE,
    why: "Ad creatives, posts and reels covers, fast enough for daily content.",
  },
  {
    title: "Google Trends",
    url: "https://trends.google.com/",
    category: BookmarkCategory.SOFTWARE,
    why: "What people in Bahrain are searching for this week, and when demand peaks.",
  },
  {
    title: "Think with Google",
    url: "https://www.thinkwithgoogle.com/",
    category: BookmarkCategory.ARTICLE,
    why: "Research on how people search and buy. Good for the why behind a campaign.",
  },
  {
    title: "HubSpot Academy",
    url: "https://academy.hubspot.com/",
    category: BookmarkCategory.COURSE,
    why: "Free courses on inbound, content and email marketing.",
  },

  // Automation
  {
    title: "n8n",
    url: "https://n8n.io/",
    category: BookmarkCategory.SOFTWARE,
    why: "The automation tool I build WhatsApp chatbots and lead flows with.",
  },
  {
    title: "n8n workflow templates",
    url: "https://n8n.io/workflows/",
    category: BookmarkCategory.REFERENCE,
    why: "Ready-made workflows to start from instead of a blank canvas.",
  },
  {
    title: "WhatsApp Business Platform docs",
    url: "https://developers.facebook.com/docs/whatsapp",
    category: BookmarkCategory.REFERENCE,
    why: "Message templates, pricing and the API behind every WhatsApp agent.",
  },
]
