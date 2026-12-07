import { linkLabels } from '~~/data/content'
import type { ContactLink } from '~/types'

export function useContactLinks() {
  const { site, social } = useAppConfig()

  const email: ContactLink | null = site.email
    ? { label: linkLabels.email, href: mailtoHref(site.email) }
    : null

  const whatsapp: ContactLink | null = site.whatsapp
    ? { label: linkLabels.whatsapp, href: whatsappHref(site.whatsapp) }
    : null

  const profiles: ContactLink[] = [
    { label: linkLabels.linkedin, href: social.linkedin },
    { label: linkLabels.github, href: social.github },
  ]

  return { email, whatsapp, profiles }
}
