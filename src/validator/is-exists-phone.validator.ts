// validators/phoneExists.ts
import { isExistedPhone } from '@/api/users/user'
import logger from '@/config/loggers'

const phoneExists = async function (node: any): Promise<boolean> {
	const value = node.value

	if (!value) return true

	try {
		const response = await isExistedPhone(value)
		return !response.success
	} catch (e) {
		logger.error(e)
		return true
	}
}

// Define validation behaviors
phoneExists.skipEmpty = true
phoneExists.blocking = true
phoneExists.debounce = 300 // Add debounce to prevent too many API calls

export default phoneExists
