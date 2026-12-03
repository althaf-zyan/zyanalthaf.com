import type { Project } from "../types/projects"

/** Two-letter client tile, drawn like the reference's project icons. */
function Initials({ children }: { children: string }) {
  return (
    <span className="font-mono text-[0.5625rem] font-semibold tracking-tight">
      {children}
    </span>
  )
}

export const PROJECTS: Project[] = [
  {
    id: "abdias",
    title: "Abdias Group of Companies",
    summary:
      "Digital marketing across five businesses in healthcare and education. Kerala, India. Ongoing.",
    skills: [
      "Social media",
      "Meta Ads",
      "Lead generation",
      "Google Business Profile",
      "Website",
      "SEO",
    ],
    icon: <Initials>AG</Initials>,
    isExpanded: true,
    titleEffect: "shimmer",
    description: `Businesses I market: home care, nursing education, study abroad, nurse recruitment and a neuro rehabilitation hospital.

- Manage social media accounts for every division.
- Plan and run Meta Ads (Facebook and Instagram) for student and recruitment enquiries.
- Lead generation across the group.
- Manage and optimise Google Business Profile listings for local search.
- Website and SEO.`,
  },
  {
    id: "iibt-agsa",
    title: "IIBT and AGSA",
    summary:
      "Digital marketing for a beauty training institute and an aesthetic lounge under one group. Aluva, Kerala.",
    skills: [
      "Social media",
      "Meta Ads",
      "WhatsApp lead gen",
      "Google Business Profile",
      "SEO",
    ],
    icon: <Initials>IA</Initials>,
    description: `Businesses I market: IIBT (International Institute of Beauty Training) and AGSA (aesthetic lounge).

- Manage social media for both businesses and the CEO's personal brand (8,000+ followers).
- Plan and run Meta Ads (Facebook and Instagram) and WhatsApp lead campaigns.
- Manage and optimise Google Business Profile listings for local search.
- SEO.`,
  },
  {
    id: "birtek",
    title: "Birtek",
    summary:
      "Website and product catalogue for a B2B global sourcing and trading company. Hong Kong, China and UK.",
    link: "https://birtek.in",
    skills: ["Website", "Product catalogue", "Translation"],
    icon: <Initials>BT</Initials>,
    description: `Offices: Hong Kong (head office), Yiwu, China (sourcing centre) and London, UK (UK and Europe).

- Manage their website, birtek.in.
- Turned five Chinese-language supplier catalogues into English product listings for international buyers.`,
  },
  {
    id: "gs-packers",
    title: "G&S Packers and Movers",
    summary:
      "Search, AI visibility and paid ads for a moving company. Kochi, Kerala.",
    link: "https://packersandmoverskerala.com",
    skills: [
      "Website",
      "Search Console",
      "SEO",
      "AEO",
      "GEO",
      "Google Ads",
      "Meta Ads",
    ],
    icon: <Initials>GS</Initials>,
    description: `- Manage their website.
- Set up and monitor Google Search Console.
- Keyword research and analysis.
- SEO, AEO and GEO, so they show up in Google and in AI answers.
- Google Ads and Meta Ads campaigns for moving enquiries.`,
  },
]
