/**
 * Formats the provided wallet address in a collapsed format.
 *
 * @param {string} walletAddress - The wallet address to be formatted.
 *
 * @return {string} The formatted collapsed wallet address.
 */
export function formatCollapsedWalletAddress(walletAddress: string): string {
	if (walletAddress.length < 7) return walletAddress
	return `${walletAddress.slice(0, 2)}...${walletAddress.slice(-4)}`
}

/**
 * Capitalizes the first letter of each word in a given name.
 *
 * @param {string} name - The name to be capitalized.
 * @return {string} The capitalized name with the first letter of each word in uppercase.
 */
export function capitalizeName(name: string) {
	if (!name) return ''

	name = name.toLowerCase()
	const splitName = name.split(' ').map((word) => word.charAt(0).toUpperCase() + word.slice(1))

	return splitName.join(' ')
}

/**
 * Removes entries with undefined values from an object.
 *
 * @param {Record<string, any>} params - The object to be cleaned.
 * @return {Record<string, any>} A new object with only defined entries.
 */
export function cleanParams(params: Record<string, any>): Record<string, any> {
	return Object.fromEntries(Object.entries(params).filter(([, value]) => value !== undefined))
}

/**
 * Formats the input value of an event target to ensure it adheres to a specific prefix structure.
 *
 * - Removes any non-numeric characters from the input value.
 * - Ensures the value begins with a '+' character. If not, appends it to the beginning.
 * - Optionally restricts the length of the value to a maximum of 4 characters.
 *
 * @param {Object} event.target - The target element on which the event occurred.
 * @param {string} event.target.value - The current value of the target element, which will be modified in place.
 * @param value
 */
export function formatPrefix(value: string) {
	// Remove any non-numeric characters
	value = value.replace(/[^0-9]/g, '')

	// Ensure the + is always at the beginning
	if (!value.startsWith('+')) value = '+' + value

	// Limit the length of the prefix (optional)
	if (value.length > 4) value = value.slice(0, 4)

	return value
}
