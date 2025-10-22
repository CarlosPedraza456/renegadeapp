import { isExistedEmail } from '@/api/users/user'

const emailExists = async function (node: any): Promise<boolean> {
	const value = node.value

	if (!value) return true

	try {
		const response = await isExistedEmail(value)
		return !response.success
	} catch (e) {
		return true
	}
}

// Define validation behaviors
emailExists.skipEmpty = true
emailExists.blocking = true
emailExists.debounce = 300 // Add debounce to prevent excessive API calls

export default emailExists
