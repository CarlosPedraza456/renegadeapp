import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useCountriesStore } from '@/stores/countries.store'
import { Country } from '@/models/Country'
import { fetchCountries } from '@/api/countries'

// Mock fetchCountries function
vi.mock('@/api/countries', () => ({
  fetchCountries: vi.fn()
}))

describe('useCountriesStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('initializes with an empty countries array', () => {
    const store = useCountriesStore()
    expect(store.countries).toEqual([])
  })

  it('getCountries updates the countries state', async () => {
    const store = useCountriesStore()
    const mockCountries = {
      items: [
        { id: 1, name: 'United States', code: 'US', flag: '🇺🇸' },
        { id: 2, name: 'Canada', code: 'CA', flag: '🇨🇦' },
      ]
    }
    fetchCountries.mockResolvedValue(mockCountries)
    await store.getCountries()
    expect(store.countries).toEqual(mockCountries.items)
  })

  it('getCountryNames returns the correct country names', async () => {
    const store = useCountriesStore()
    const mockCountries = {
      items: [
        { id: 1, name: 'United States', code: 'US', flag: '🇺🇸' },
        { id: 2, name: 'Canada', code: 'CA', flag: '🇨🇦' },
      ]
    }
    fetchCountries.mockResolvedValue(mockCountries)
    await store.getCountries()
    expect(store.getCountryNames()).toEqual(['United States', 'Canada'])
  })

  it('getCountryNamesWithFlag returns the correct country names with flags', async () => {
    const store = useCountriesStore()
    const mockCountries = {
      items: [
        { id: 1, name: 'United States', code: 'US', flag: '🇺🇸' },
        { id: 2, name: 'Canada', code: 'CA', flag: '🇨🇦' },
      ]
    }
    fetchCountries.mockResolvedValue(mockCountries)
    await store.getCountries()
    expect(store.getCountryNamesWithFlag()).toEqual(['🇺🇸 United States', '🇨🇦 Canada'])
  })

  it('getCountryCodeByName returns the correct country code', async () => {
    const store = useCountriesStore()
    const mockCountries = {
      items: [
        { id: 1, name: 'United States', code: 'US', flag: '🇺🇸' },
        { id: 2, name: 'Canada', code: 'CA', flag: '🇨🇦' },
      ]
    }
    fetchCountries.mockResolvedValue(mockCountries)
    await store.getCountries()
    expect(store.getCountryCodeByName('🇺🇸 United States')).toBe('US')
    expect(store.getCountryCodeByName('🇨🇦 Canada')).toBe('CA')
  })

  it('getCountryIDByName returns the correct country ID', async () => {
    const store = useCountriesStore()
    const mockCountries = {
      items: [
        { id: 1, name: 'United States', code: 'US', flag: '🇺🇸' },
        { id: 2, name: 'Canada', code: 'CA', flag: '🇨🇦' },
      ]
    }
    fetchCountries.mockResolvedValue(mockCountries)
    await store.getCountries()
    expect(store.getCountryIDByName('🇺🇸 United States')).toBe(1)
    expect(store.getCountryIDByName('🇨🇦 Canada')).toBe(2)
  })

  it('getCountryNameWithFlagById returns the correct country name with flag', async () => {
    const store = useCountriesStore()
    const mockCountries = {
      items: [
        { id: 1, name: 'United States', code: 'US', flag: '🇺🇸' },
        { id: 2, name: 'Canada', code: 'CA', flag: '🇨🇦' },
      ]
    }
    fetchCountries.mockResolvedValue(mockCountries)
    await store.getCountries()
    expect(store.getCountryNameWithFlagById(1)).toBe('🇺🇸 United States')
    expect(store.getCountryNameWithFlagById(2)).toBe('🇨🇦 Canada')
  })
})
