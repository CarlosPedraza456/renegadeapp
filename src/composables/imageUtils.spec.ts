import { describe, it, expect } from 'vitest'
import { resolveImageUrl } from './imageUtils'

describe('resolveImageUrl', () => {
	it('should resolve the image URL correctly for a given image path', () => {
		const imagePath = 'example.png'
		const result = resolveImageUrl(imagePath)
		const expectedUrl = new URL(`../assets/images/${imagePath}`, import.meta.url).href
		expect(result).toBe(expectedUrl)
	})

	it('should handle empty image path', () => {
		const imagePath = ''
		const result = resolveImageUrl(imagePath)
		const expectedUrl = new URL(`../assets/images/${imagePath}`, import.meta.url).href
		expect(result).toBe(expectedUrl)
	})

	it('should handle image paths with subdirectories', () => {
		const imagePath = 'subdir/example.png'
		const result = resolveImageUrl(imagePath)
		const expectedUrl = new URL(`../assets/images/${imagePath}`, import.meta.url).href
		expect(result).toBe(expectedUrl)
	})

	it('should handle image paths with special characters', () => {
		const imagePath = 'example image@2x.png'
		const result = resolveImageUrl(imagePath)
		const expectedUrl = new URL(`../assets/images/${imagePath}`, import.meta.url).href
		expect(result).toBe(expectedUrl)
	})
})
