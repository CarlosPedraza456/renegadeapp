import { useI18n } from 'vue-i18n'

/**
 * @description Composable for handling translations.
 * It provides functions to get a translated text for a single item or a list of items.
 * It uses vue-i18n's `t` function internally.
 *
 * @returns {{
 *   translateText: <T extends Record<string, any>>(item: T, translationKeyPrefix: string, textProperty: keyof T) => string,
 *   translateList: <T extends Record<string, any>>(items: T[], translationKeyPrefix: string, textProperty: keyof T) => string[]
 * }}
 */
export const useTranslation = () => {
	const { t } = useI18n()

	/**
	 * @description Gets a translated string for a given item's property.
	 * It constructs a translation key by using the original text as-is and prepending a prefix.
	 * If the translation exists, it returns the translated text. Otherwise, it returns the original text.
	 *
	 * @param {T} item - The object containing the text to be translated.
	 * @param {string} translationKeyPrefix - The prefix for the translation key.
	 * @param {keyof T} textProperty - The property of the item that holds the text.
	 * @returns {string} The translated text or the original text if no translation is found.
	 * @template T
	 */
	const translateText = <T extends Record<string, any>>(item: T, translationKeyPrefix: string, textProperty: keyof T): string => {
		const originalText = item[textProperty] as string
		const translationKey = `${translationKeyPrefix}.${originalText}`
		const translation = t(translationKey)

		return translation !== translationKey ? translation : originalText
	}

	/**
	 * @description Translates a specific property for a list of items.
	 *
	 * @param {T[]} items - The array of objects to translate.
	 * @param {string} translationKeyPrefix - The prefix for the translation key.
	 * @param {keyof T} textProperty - The property of the items that holds the text to be translated.
	 * @returns {string[]} An array of translated strings.
	 * @template T
	 */
	const translateList = <T extends Record<string, any>>(items: T[], translationKeyPrefix: string, textProperty: keyof T): string[] => {
		return items.map((item) => translateText(item, translationKeyPrefix, textProperty))
	}

	return {
		translateText,
		translateList,
	}
}
