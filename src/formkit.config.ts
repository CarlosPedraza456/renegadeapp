import { de, en, es, fr, pt } from '@formkit/i18n'
import { createInput, defaultConfig } from '@formkit/vue'
import { genesisIcons } from '@formkit/icons'
import { isPasswordValidator } from '@/validator/is-password.validator'
import phoneNumber from '@/validator/is-phone.validator'
import isAdult from '@/validator/is-adult.validator'
import isLatin from '@/validator/is-latin.validator'
import DropdownMenu from '@/components/inputs/DropdownMenu.vue'
import isIBANValidator from '@/validator/is-iban.validator'
import isIBANCountry from '@/validator/is-iban-country.validator'
import isBICValidator from '@/validator/is-bic.validator'
import isAccountIdStriga from '@/validator/is-account-id.striga.validator'
import DatePicker from '@/components/inputs/DatePicker.vue'
import isIBANVExistsValidator from '@/validator/is-iban-exists.validator'
import isSeniorAgeLimit from '@/validator/senior-age-limit.validator'
import isEthereumAddressValidator from '@/validator/is-ethereum-address.validator'
import isCardNumberValidator from '@/validator/is-card-number.validator'
import isCVVValidator from '@/validator/is-cvv.validator'
import isCardExpiredDateValidator from '@/validator/is-card-expired-date.validator'

export default defaultConfig({
	locales: { en, fr, de, pt, es },
	locale: 'en',
	theme: 'genesis',
	rules: {
		isPasswordValidator,
		phoneNumber,
		isAdult,
		isSeniorAgeLimit,
		isLatin,
		isIBANValidator,
		isIBANCountry,
		isBICValidator,
		isAccountIdStriga,
		isIBANVExistsValidator,
		isEthereumAddressValidator,
		isCardNumberValidator,
		isCVVValidator,
		isCardExpiredDateValidator,
	},
	inputs: {
		dropdownMenu: createInput(DropdownMenu, { props: ['options', 'value', 'isLoading'] }),
		datePicker: createInput(DatePicker, { props: ['maxDate', 'placeholder'] }),
	},
	messages: {
		de: {
			validation: {
				isLatin({ name }) {
					return `${name} darf nur lateinische Zeichen enthalten`
				},
				isAdult() {
					return 'Wenn Sie unter 18 Jahre alt sind, nutzen Sie diesen Dienst bitte nicht'
				},
				isSeniorAgeLimit() {
					return 'Wenn Sie über 75 Jahre alt sind, bitten wir Sie, diesen Dienst nicht zu nutzen'
				},
				isIBANVExistsValidator() {
					return 'Diese IBAN existiert bereits'
				},
				isPasswordValidator() {
					return 'Ungültiges Passwort'
				},
				isEthereumAddressValidator() {
					return 'Ungültige Ethereum-Adresse'
				},
				isCardNumberValidator() {
					return 'Kartennummer ist ungültig'
				},
				isCVVValidator() {
					return 'CVV ist ungültig'
				},
				isCardExpiredDateValidator() {
					return 'Das Ablaufdatum der Karte ist ungültig'
				},
			},
		},
		fr: {
			validation: {
				isLatin({ name }) {
					return `${name} doit contenir uniquement des caractères latins`
				},
				isAdult() {
					return 'Si vous avez moins de 18 ans, veuillez ne pas utiliser ce service'
				},
				isSeniorAgeLimit() {
					return 'Si vous avez plus de 75 ans, veuillez vous abstenir d\'utiliser ce serviceo'
				},
				isIBANVExistsValidator() {
					return 'Cet IBAN existe déjà'
				},
				isPasswordValidator() {
					return 'Mot de passe invalide'
				},
				isEthereumAddressValidator() {
					return 'Adresse Ethereum invalide'
				},
				isCardNumberValidator() {
					return 'Le numéro de carte n’est pas valide'
				},
				isCVVValidator() {
					return 'Le CVV n’est pas valide'
				},
				isCardExpiredDateValidator() {
					return 'La date d’expiration de la carte n’est pas valide'
				},
			},
		},
		es: {
			validation: {
				isLatin({ name }) {
					return `${name} debe contener solo caracteres latinos`
				},
				isAdult() {
					return 'Si tienes menos de 18 años, por favor abstente de usar este servicio'
				},
				isSeniorAgeLimit() {
					return 'Si tiene más de 75 años, por favor, absténgase de usar este servicio'
				},
				isIBANVExistsValidator() {
					return 'Este IBAN ya existe'
				},
				isPasswordValidator() {
					return 'Contraseña inválida'
				},
				isEthereumAddressValidator() {
					return 'Dirección de Ethereum no válida'
				},
				isCardNumberValidator() {
					return 'El número de tarjeta no es válido'
				},
				isCVVValidator() {
					return 'El CVV no es válido'
				},
				isCardExpiredDateValidator() {
					return 'La fecha de vencimiento de la tarjeta no es válida'
				},
			},
		},
		pt: {
			validation: {
				isLatin({ name }) {
					return `${name} deve conter apenas caracteres latinos`
				},
				isAdult() {
					return 'Se você tem menos de 18 anos, favor não utilizar este serviço'
				},
				isSeniorAgeLimit() {
					return 'Se você tiver mais de 75 anos, por favor, evite usar este serviço'
				},
				isIBANVExistsValidator() {
					return 'Este IBAN já existe'
				},
				isPasswordValidator() {
					return 'Senha inválida'
				},
				isEthereumAddressValidator() {
					return 'Endereço Ethereum inválido'
				},
				isCardNumberValidator() {
					return 'O número do cartão não é válido'
				},
				isCVVValidator() {
					return 'CVV inválido'
				},
				isCardExpiredDateValidator() {
					return 'A data de validade do cartão não é válida'
				},
			},
		},
		en: {
			validation: {
				isLatin({ name }) {
					return `${name} must contain only latin characters`
				},
				isAdult() {
					return 'If you are under the age of 18, please refrain from using this service'
				},
				isSeniorAgeLimit() {
					return 'If you are over the age of 75, please refrain from using this service'
				},
				isPasswordValidator() {
					return 'Invalid password'
				},
				isBICValidator() {
					return 'Invalid BIC'
				},
				isIBANCountry() {
					return 'IBAN from the country is not supported.'
				},
				isIBANVExistsValidator() {
					return 'This IBAN  is already exists'
				},
				isIBANValidator() {
					return 'Invalid IBAN'
				},
				isEthereumAddressValidator() {
					return 'Invalid Ethereum address'
				},
				isCardNumberValidator() {
					return 'Card number is not valid'
				},
				isCVVValidator() {
					return 'CVV is not valid'
				},
				isCardExpiredDateValidator() {
					return 'Card expiry date is not valid'
				},
			},
		},
	},
	icons: {
		...genesisIcons,
	},
})
