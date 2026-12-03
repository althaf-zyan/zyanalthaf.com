import type { Metadata } from "next"

import { X_HANDLE } from "@/config/site"
import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld"
import { Markdown } from "@/components/markdown"
import {
  PageHeading,
  PageHeadingDescription,
  PageHeadingTagline,
  PageHeadingTitle,
} from "@/components/page-heading"

const title = "Now"
const description =
  "What I'm doing now: freelance digital marketing from Bahrain."

const ogImage = `/og/simple?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/now",
  },
  openGraph: {
    url: "/now",
    type: "website",
    images: {
      url: ogImage,
      width: 1200,
      height: 630,
      alt: title,
    },
  },
  twitter: {
    card: "summary_large_image",
    site: X_HANDLE,
    creator: X_HANDLE,
    images: [ogImage],
  },
}

// Bump this whenever the page content changes.
const LAST_UPDATED = "2026-12-03"

const content = `## Right now

### Freelancing from Bahrain

I've moved to Manama and I work freelance: Meta Ads, SEO, social media and WhatsApp automation for businesses that need more enquiries. I'm taking on new clients in Bahrain. To talk about your business, [message me on WhatsApp](https://wa.me/97333118352) or [find me on LinkedIn](https://linkedin.com/in/zyanalthaf).

### Current clients

I manage social media, Meta Ads, Google Business Profile listings and SEO for my clients in Kerala, remotely: [Abdias Group](/#projects), IIBT and AGSA, and G&S Packers and Movers.

### Building WhatsApp agents

I'm building WhatsApp agents with n8n that answer enquiries in English and Arabic, collect the details and hand warm leads to a person. Clinics and training institutes are the first fit. More on that in the [blog](/blog/whatsapp-enquiries-with-ai).

### Learning Arabic

I speak English, Malayalam and some Hindi, and I am learning Arabic as a beginner.

## At a glance

- **Work**: Freelance digital marketer since January 2026
- **Paid ads**: Meta Ads Manager, Facebook and Instagram Ads, Meta Business Suite, Google Ads (PPC), WhatsApp lead generation
- **SEO**: on-page and local SEO, SEO content, Rank Math, Google Search Console, Google Business Profile
- **Content**: social media management, content creation, ad creatives, Canva
- **Web and automation**: WordPress, Elementor, n8n, WhatsApp chatbots, HTML, CSS, JavaScript, MERN stack
- **Certifications**: AI Integrated Digital Marketing (The TET Skills, 2026, Grade A+); MERN Stack Development (One Team Solutions Edtech, with a 60-day internship)
- **Education**: B.Sc. Physics with Computer Applications, Al Ameen College, MG University, 2025
- **Languages**: English (fluent), Malayalam (native), Hindi (basic), Arabic (beginner, learning)
- **Location**: Manama, Bahrain

## Recently

- 2026-12-03: put this site online, with the first posts.
`

export default function NowPage() {
  return (
    <>
      <JsonLdScript
        data={jsonLdBreadcrumbList([
          {
            name: "Home",
            href: "/",
          },
          {
            name: "Now",
            href: "/now",
          },
        ])}
      />

      <div>
        <PageHeading>
          <PageHeadingTagline>Now</PageHeadingTagline>
          <PageHeadingTitle>What I&apos;m doing now.</PageHeadingTitle>
          <PageHeadingDescription>
            Updated {LAST_UPDATED}.
          </PageHeadingDescription>
        </PageHeading>

        <div className="h-4" />

        <div className="screen-line-bottom h-px" />

        <div className="typeset typeset-description mx-auto max-w-3xl px-4 py-8">
          <Markdown>{content}</Markdown>
        </div>
      </div>
    </>
  )
}
