import { describe, it, expect } from 'vitest'
import { isOlderThan18Years, isLaterThanToday, isEarlierThanToday } from './dateUtils'

describe('isOlderThan18Years', () => {
	it('should return true for a date more than 18 years ago', () => {
		const date = new Date(new Date().getFullYear() - 19, 0, 1) // 19 years ago
		expect(isOlderThan18Years(date)).toBe(true)
	})

	it('should return false for a date less than 18 years ago', () => {
		const date = new Date(new Date().getFullYear() - 17, 0, 1) // 17 years ago
		expect(isOlderThan18Years(date)).toBe(false)
	})

	it('should return true for a date exactly 18 years ago', () => {
		const date = new Date(new Date().getFullYear() - 18, 0, 1) // 18 years ago
		expect(isOlderThan18Years(date)).toBe(true)
	})
})

describe('isLaterThanToday', () => {
	it('should return true for a future date', () => {
		const date = new Date(new Date().getTime() + 86400000) // 1 day in the future
		expect(isLaterThanToday(date)).toBe(true)
	})

	it('should return false for today\'s date', () => {
		const date = new Date()
		expect(isLaterThanToday(date)).toBe(false)
	})

	it('should return false for a past date', () => {
		const date = new Date(new Date().getTime() - 86400000) // 1 day in the past
		expect(isLaterThanToday(date)).toBe(false)
	})
})

describe('isEarlierThanToday', () => {
	it('should return true for a past date', () => {
		const date = new Date(new Date().getTime() - 86400000) // 1 day in the past
		expect(isEarlierThanToday(date)).toBe(true)
	})

	it('should return false for today\'s date', () => {
		const date = new Date()
		expect(isEarlierThanToday(date)).toBe(false)
	})

	it('should return false for a future date', () => {
		const date = new Date(new Date().getTime() + 86400000) // 1 day in the future
		expect(isEarlierThanToday(date)).toBe(false)
	})
})
