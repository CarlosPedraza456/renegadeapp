import { BeneficiaryGateway } from '@/api/beneficiary/BeneficiaryGateway'

const isIBANVExistsValidator = async (node: any, prevIBAN: string): Promise<boolean> => {
	try {
		const iban = node.value?.replace(/[^a-zA-Z0-9]/g, '')

		if (prevIBAN && prevIBAN === iban) return true

		const beneficiary = await BeneficiaryGateway.getOne({
			iban,
		}).catch(() => {
			return null
		})

		return !beneficiary
	} catch {
		return false
	}
}

isIBANVExistsValidator.skipEmpty = true
isIBANVExistsValidator.blocking = true
isIBANVExistsValidator.debounce = 300 // Add debounce to prevent excessive API calls

export default isIBANVExistsValidator
