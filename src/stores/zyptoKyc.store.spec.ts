import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useZyptoKyc } from '@/stores/zyptoKyc.store'
import { KycIdDocument, IdDocLang } from '@/models/zypto/KycIdDocument'
import { KycAddress, AddressDocLang } from '@/models/zypto/KycAddress'

describe('useZyptoKyc', () => {
	beforeEach(() => {
		setActivePinia(createPinia())
	})

	it('initializes with correct default state', () => {
		const store = useZyptoKyc()
		expect(store.documentId).toBeInstanceOf(KycIdDocument)
		expect(store.address).toBeInstanceOf(KycAddress)
	})

	it('sets the ID document language correctly', () => {
		const store = useZyptoKyc()
		store.setIdDocLang('lang.English')

		expect(store.documentId.idDocLang).toBe(IdDocLang.English)
	})

	it('sets the address document language correctly', () => {
		const store = useZyptoKyc()
		store.setAddressDocumentLang('lang.English')

		expect(store.address.addressLangId).toBe(AddressDocLang.English)
	})
})
