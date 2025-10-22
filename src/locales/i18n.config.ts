import { createI18n } from 'vue-i18n'
import locales from '@/locales/index'

const numberFormats = {
	en: {
		currency: {
			style: 'currency' as const,
			currency: 'USD' as const,
			notation: 'standard' as const,
		},
		usd: {
			style: 'currency' as const,
			currency: 'USD' as const,
			notation: 'standard' as const,
		},
		eur: {
			style: 'currency' as const,
			currency: 'EUR' as const,
			notation: 'standard' as const,
		},
		blankCurrency: {
			style: 'decimal' as const,
			minimumFractionDigits: 2,
			maximumFractionDigits: 2,
		},
		percent: {
			style: 'percent' as const,
			maximumFractionDigits: 2,
		},
	},
	es: {
		currency: {
			style: 'currency' as const,
			currency: 'EUR' as const,
			notation: 'standard' as const,
		},
		usd: {
			style: 'currency' as const,
			currency: 'USD' as const,
			notation: 'standard' as const,
		},
		eur: {
			style: 'currency' as const,
			currency: 'EUR' as const,
			notation: 'standard' as const,
		},
		blankCurrency: {
			style: 'decimal' as const,
			minimumFractionDigits: 2,
			maximumFractionDigits: 2,
		},
		percent: {
			style: 'percent' as const,
			maximumFractionDigits: 2,
		},
	},
	de: {
		currency: {
			style: 'currency' as const,
			currency: 'EUR' as const,
			notation: 'standard' as const,
		},
		usd: {
			style: 'currency' as const,
			currency: 'USD' as const,
			notation: 'standard' as const,
		},
		eur: {
			style: 'currency' as const,
			currency: 'EUR' as const,
			notation: 'standard' as const,
		},
		blankCurrency: {
			style: 'decimal' as const,
			minimumFractionDigits: 2,
			maximumFractionDigits: 2,
		},
		percent: {
			style: 'percent' as const,
			maximumFractionDigits: 2,
		},
	},
	pt: {
		currency: {
			style: 'currency' as const,
			currency: 'EUR' as const,
			notation: 'standard' as const,
		},
		usd: {
			style: 'currency' as const,
			currency: 'USD' as const,
			notation: 'standard' as const,
		},
		eur: {
			style: 'currency' as const,
			currency: 'EUR' as const,
			notation: 'standard' as const,
		},
		blankCurrency: {
			style: 'decimal' as const,
			minimumFractionDigits: 2,
			maximumFractionDigits: 2,
		},
		percent: {
			style: 'percent' as const,
			maximumFractionDigits: 2,
		},
	},
	fr: {
		currency: {
			style: 'currency' as const,
			currency: 'EUR' as const,
			notation: 'standard' as const,
		},
		usd: {
			style: 'currency' as const,
			currency: 'USD' as const,
			notation: 'standard' as const,
		},
		eur: {
			style: 'currency' as const,
			currency: 'EUR' as const,
			notation: 'standard' as const,
		},
		blankCurrency: {
			style: 'decimal' as const,
			minimumFractionDigits: 2,
			maximumFractionDigits: 2,
		},
		percent: {
			style: 'percent' as const,
			maximumFractionDigits: 2,
		},
	},
} as const

const datetimeFormats = {
	'en-US': {
		short: {
			year: 'numeric' as const,
			month: 'numeric' as const,
			day: 'numeric' as const,
		},
		hour: {
			hour: 'numeric' as const,
			minute: 'numeric' as const,
		},
	},
	en: {
		short: {
			year: 'numeric' as const,
			month: 'numeric' as const,
			day: 'numeric' as const,
		},
		hour: {
			hour: 'numeric' as const,
			minute: 'numeric' as const,
		},
	},
	es: {
		short: {
			year: 'numeric' as const,
			month: 'numeric' as const,
			day: 'numeric' as const,
		},
		hour: {
			hour: 'numeric' as const,
			minute: 'numeric' as const,
		},
	},
	de: {
		short: {
			year: 'numeric' as const,
			month: 'numeric' as const,
			day: 'numeric' as const,
		},
		hour: {
			hour: 'numeric' as const,
			minute: 'numeric' as const,
		},
	},
	pt: {
		short: {
			year: 'numeric' as const,
			month: 'numeric' as const,
			day: 'numeric' as const,
		},
		hour: {
			hour: 'numeric' as const,
			minute: 'numeric' as const,
		},
	},
	fr: {
		short: {
			year: 'numeric' as const,
			month: 'numeric' as const,
			day: 'numeric' as const,
		},
		hour: {
			hour: 'numeric' as const,
			minute: 'numeric' as const,
		},
	},
} as const

function getNavigatorLanguage(): string {
	const savedLanguage = localStorage.getItem('lang')
	if (savedLanguage) return savedLanguage

	const primaryLanguage = navigator.language.split('-')[0]
	const supportedLanguages = ['es', 'de', 'pt', 'fr', 'en'] as string[]

	const includesLanguage = supportedLanguages.includes(primaryLanguage)
	return includesLanguage ? primaryLanguage : 'en'
}

export function getI18nConfig() {
	const locale = getNavigatorLanguage()

	return createI18n({
		legacy: false,
		locale,
		fallbackLocale: 'en',
		messages: locales,
		silentTranslationWarn: true,
		silentFallbackWarn: true,
		missingWarn: false,
		fallbackWarn: false,
		numberFormats,
		datetimeFormats,
	})
}

export const languageTranslations: Record<string, string> = {
	en: 'English',
	es: 'Español',
	de: 'Deutsch',
	pt: 'Português',
	fr: 'Français',
}
