export type PageKey =
  | 'work'
  | 'about'
  | 'ventures'
  | 'speaking'
  | 'writing'
  | 'contact'
  | 'home'

export const NAV_ITEMS: { key: PageKey; label: string }[] = [
  { key: 'work', label: 'Work' },
  { key: 'about', label: 'About' },
  { key: 'ventures', label: 'Ventures' },
  { key: 'speaking', label: 'Speaking' },
  { key: 'writing', label: 'Writing' },
  { key: 'contact', label: 'Contact' },
]
