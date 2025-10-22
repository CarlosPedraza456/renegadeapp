export async function retryWithDelay(fn: () => Promise<any>, retries: number, delay: number): Promise<any> {
	return fn().catch(async (error) => {
		if (error.response?.status === 401 && retries > 0) {
			console.log(`Retrying... attempts remaining: ${retries}`)
			await new Promise((resolve) => setTimeout(resolve, delay))
			return retryWithDelay(fn, retries - 1, delay)
		} else throw error
	})
}
