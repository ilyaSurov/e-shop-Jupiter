export interface SiteContacts {
  email: string
  phone: string
  phone2?: string
  address: string
  workingHours: string
  telegram?: string
  vk?: string
  instagram?: string
}

const DEFAULT_CONTACTS: SiteContacts = {
  email: 'support@jupiter.ru',
  phone: '+7 (8412) 123-45-67',
  phone2: '',
  address: 'г. Пенза, ул. Строительная, д. 1',
  workingHours: 'Пн–Пт: 9:00–18:00',
  telegram: '',
  vk: '',
  instagram: '',
}

const CONTACT_KEYS: Array<keyof SiteContacts> = [
  'email', 'phone', 'phone2', 'address', 'workingHours', 'telegram', 'vk', 'instagram',
]

export function useSettings() {
  const config = useRuntimeConfig().public as { apiUserUrl: string }

  const contacts = useState<SiteContacts>('site_contacts', () => ({ ...DEFAULT_CONTACTS }))
  const loaded = useState<boolean>('site_contacts_loaded', () => false)

  async function loadContacts(): Promise<void> {
    if (loaded.value) return
    try {
      const data = await $fetch<Record<string, string>>(`${config.apiUserUrl}/settings`)
      const result = { ...DEFAULT_CONTACTS }
      for (const key of CONTACT_KEYS) {
        const prefixedKey = `contact.${key}`
        if (data[prefixedKey] !== undefined) {
          (result as Record<string, string>)[key] = data[prefixedKey]
        }
      }
      contacts.value = result
      loaded.value = true
    } catch {
      // use defaults
    }
  }

  return { contacts, loadContacts }
}
