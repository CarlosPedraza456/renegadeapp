import { defineStore } from 'pinia'
import { AddressDocLang, KycAddress } from '@/models/zypto/KycAddress'
import { IdDocLang, KycIdDocument } from '@/models/zypto/KycIdDocument'

export const useZyptoKyc = defineStore({
	// unique id of the store across your application
	id: 'zyptoKyc',

	// Properties
	state: () => ({
		documentId: new KycIdDocument({}) as KycIdDocument,
		address: new KycAddress({}) as KycAddress,
	}),

	actions: {
		setIdDocLang(value: string) {
			const idDocLang: string = value.replace('lang.', '')
			this.documentId.idDocLang = IdDocLang[`${idDocLang}` as keyof typeof IdDocLang] as string
		},
		setAddressDocumentLang(value: string) {
			const idDocLang: string = value.replace('lang.', '')
			this.address.addressLangId = AddressDocLang[`${idDocLang}` as any] as string
		},
	},
})
