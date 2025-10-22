import WAValidator from 'multicoin-address-validator'

const isEthereumAddressValidator = (node: any) => {
	try {
		return WAValidator.validate(node.value, 'Ethereum')
	} catch {
		return false
	}
}

// Skip validation for empty values (optional)
isEthereumAddressValidator.skipEmpty = true

export default isEthereumAddressValidator
