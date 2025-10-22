export function resolveImageUrl(imagePath: string) {
	return new URL(`../assets/images/${imagePath}`, import.meta.url).href
}

export function resolveBadgeeUrl(imagePath: string) {
	return new URL(`../assets/images/badges/${imagePath}`, import.meta.url).href
}
