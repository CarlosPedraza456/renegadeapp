import { describe, it, expect, vi } from 'vitest'
import axios from 'axios'
import { fetchCountries } from './countries'

vi.mock('axios')

describe('fetchCountries', () => {
	it('should fetch countries successfully', async () => {
		const mockCountries = [{ name: 'Country1' }, { name: 'Country2' }]
		axios.get.mockResolvedValue({ data: mockCountries })

		const result = await fetchCountries()

		expect(result).toEqual(mockCountries)
		expect(axios.get).toHaveBeenCalledWith(`${import.meta.env.VITE_API_BASE_URL}/countries`)
	})
	it('should throw an error if the request fails', async () => {
		const errorMessage = 'Network Error'
		axios.get.mockRejectedValue(new Error(errorMessage))

		await expect(fetchCountries()).rejects.toThrow(errorMessage)
		expect(axios.get).toHaveBeenCalledWith(`${import.meta.env.VITE_API_BASE_URL}/countries`)
	})
})
