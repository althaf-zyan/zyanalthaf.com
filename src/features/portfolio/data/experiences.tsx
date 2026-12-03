import type { Experience } from "@/features/portfolio/types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "freelance",
    companyName: "Self-employed",
    location: "Kerala, India",
    positions: [
      {
        id: "freelance-digital-marketer",
        title: "Freelance Digital Marketer",
        employmentPeriod: { start: "01.2026" },
        employmentType: "Freelance",
        description: `**Abdias Group of Companies**: home care, nursing education, study abroad, nurse recruitment and a neuro rehabilitation hospital
- Manage social media accounts across several business divisions.
- Plan and run Meta Ads (Facebook and Instagram) to bring in student and recruitment enquiries.
- Manage and optimise Google Business Profile listings for local search.

**IIBT and AGSA, Aluva**: beauty training academy and aesthetic lounge
- Manage social media for IIBT, AGSA and the CEO's personal brand account (8,000+ followers).
- Run Meta Ads and WhatsApp lead generation campaigns.
- Plan and create social media content and ad creatives.

**G&S Packers and Movers**: packersandmoverskerala.com
- On-page, local and content SEO with Rank Math.
- Track search performance in Google Search Console.
- Manage Google Ads (PPC) and other Google marketing services.

**Restaurants and home-product sellers**
- Ran Meta Ads and created content, including WhatsApp-order campaigns.
- Built WordPress and Elementor websites, and set up WhatsApp chatbots with n8n.`,
        skills: [
          "Meta Ads",
          "Google Ads",
          "SEO",
          "Google Business Profile",
          "Social media",
          "WhatsApp lead gen",
          "WordPress",
          "n8n",
        ],
        isExpanded: true,
      },
    ],
    isCurrentEmployer: true,
  },
]
