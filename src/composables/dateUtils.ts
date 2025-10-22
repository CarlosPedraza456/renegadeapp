export function isOlderThan18Years(date: Date): boolean {
	// check if this date is older than the date from today 18 years ago
	const today = new Date()
	const eighteenYearsAgo = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate())

	return date <= eighteenYearsAgo
}

export function isLaterThanToday(date: Date): boolean {
	const today = new Date()
	return date > today
}

export function isEarlierThanToday(date: Date): boolean {
	const today = new Date()
	return date < today
}

export function formatSeconds(seconds: number) {
	const hrs = Math.floor(seconds / 3600) // Calculate hours
	const mins = Math.floor((seconds % 3600) / 60) // Calculate remaining minutes
	const secs = seconds % 60 // Calculate remaining seconds

	// Format as hh:mm:ss
	if (hrs > 0) return `${String(hrs).padStart(2, '0')}h ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`
	// Format as mm:ss
	else if (mins > 0) return `${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`
	// Format as ss
	else return `${String(secs).padStart(2, '0')}s`
}
