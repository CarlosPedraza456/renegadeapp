// Define the custom validation rule
const isAccountIdStriga = function (node: any) {
	try {
		const hexPattern = /^[a-f0-9]{32}$/i
		return hexPattern.test(node.value) // Return true if valid, false otherwise
	} catch {
		return false
	}
}

// Optional: Customize rule behavior
isAccountIdStriga.blocking = true // Prevent submission if invalid
isAccountIdStriga.skipEmpty = false // Validate even if the input is empty

export default isAccountIdStriga
