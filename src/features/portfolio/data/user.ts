import type { User } from "@/features/portfolio/types/user"

const BIO =
  "Digital marketer in Bahrain. Meta Ads, SEO and WhatsApp automation for businesses that need more enquiries."

export const USER: User = {
  firstName: "Muhammed",
  lastName: "Althaf",
  displayName: "Muhammed Althaf",
  username: "zyanalthaf",
  bio: BIO,
  // Rendered as plain text, not markdown — keep these free of link syntax.
  flipSentences: [
    "Digital marketer, now in Bahrain.",
    "Meta Ads, SEO and WhatsApp automation.",
    "Freelance, taking on new clients in Bahrain.",
  ],
  jobTitle: "Digital Marketer",
  address: "Manama, Bahrain",
  // base64 so scrapers don't pick the address up from the HTML.
  emailB64: "enlhbmFsdGhhZi5pbkBnbWFpbC5jb20=",
  jobs: [
    {
      title: "Freelance Digital Marketer",
      company: "Self-employed",
      website: "https://linkedin.com/in/zyanalthaf",
      experienceId: "freelance",
    },
  ],
  about: `I'm Althaf, people call me Zyan. I help businesses get more enquiries with Meta Ads, SEO and WhatsApp, and I build the small websites and automations that catch those enquiries.

I studied Physics with Computer Applications, learned to build with the MERN stack, and then spent my time running ads, SEO and social media for businesses in Kerala: a group of healthcare and education companies, a beauty academy, a moving company, restaurants and home-product sellers.

Now I'm based in Bahrain and work freelance, for clients here and back home. Marketing brings the leads; automation makes sure none of them are missed. I do both.
`,
  avatar: "/images/avatar.webp",
  avatarSketch: "/images/avatar.webp",
  ogImage: `/og/simple?title=Muhammed%20Althaf&description=${encodeURIComponent(BIO)}`,
  keywords: [
    "muhammed althaf",
    "zyan",
    "zyanalthaf",
    "digital marketer bahrain",
    "meta ads bahrain",
    "seo bahrain",
    "whatsapp automation",
    "social media marketing",
  ],
  timeZone: "Asia/Bahrain",
  dateCreated: "2026-12-03",
}
