import { linkLabels } from '~~/data/content'
import type { ContactLink } from '~/types'

export function useContactLinks() {
  const { site, social } = useAppConfig()

  const email: ContactLink | null = site.email
    ? { label: linkLabels.email, href: mailtoHref(site.email), icon: 'mail' }
    : null

  const whatsapp: ContactLink | null = site.whatsapp
    ? { label: linkLabels.whatsapp, href: whatsappHref(site.whatsapp), icon: 'whatsapp' }
    : null

  const profiles: ContactLink[] = [
    { label: linkLabels.linkedin, href: social.linkedin, icon: 'linkedin' },
    { label: linkLabels.github, href: social.github, icon: 'github' },
  ]

  return { email, whatsapp, profiles }
}
