import {
  Facebook01Icon,
  InstagramIcon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import { GitHubIcon, LinkedInIcon } from "@/components/icons"
import type { SocialName } from "@/features/portfolio/data/social-links"

/**
 * Presentation binding for social profiles. Kept separate from the social
 * data so the data layer stays JSX-free. Keyed by `SocialName` so it stays
 * exhaustive with the registry.
 */
export const SOCIAL_ICONS: Record<SocialName, React.JSX.Element> = {
  linkedin: <LinkedInIcon />,
  instagram: <HugeiconsIcon icon={InstagramIcon} />,
  facebook: <HugeiconsIcon icon={Facebook01Icon} />,
  github: <GitHubIcon />,
  whatsapp: <HugeiconsIcon icon={WhatsappIcon} />,
}
