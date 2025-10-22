
export function createI18nMock() {
	return {
		global: {
			t: (key: string) => key,
		},
	}
}
