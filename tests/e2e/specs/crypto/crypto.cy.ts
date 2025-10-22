import { LogInAccessTokenResponse } from '../../../../src/models/auth'
import { ICheckAccessStrigaRes } from '../../../../src/models/striga/check-access.striga.interface'
import {
	API_BASE_URL,
	interceptFixerSuccess,
	interceptGetUserSuccess,
	interceptGetUserSuccessWaitingListPassed,
	interceptLoginSuccess,
} from '../../support/interceptors'

function interceptRefreshSuccess() {
	cy.intercept('GET', `${API_BASE_URL}/auth/refresh`, {
		statusCode: 201,
		body: {
			refreshToken: 'test',
			accessToken: 'test',
		} as LogInAccessTokenResponse,
	}).as('checkOtpFailure')
}

function interceptStrigaHasAccessSuccess() {
	cy.intercept('GET', `${API_BASE_URL}/striga/access/check-access`, {
		statusCode: 201,
		body: {
			hasAccess: true,
		} as ICheckAccessStrigaRes,
	}).as('checkOtpFailure')
}

function interceptStrigaWallets() {
	cy.intercept('GET', `${API_BASE_URL}/striga/wallets`, {
		statusCode: 200,
		body: {
			walletId: 'sdfdsfsd',
			syncedOwnerId: 'sdfsdfdsf',
			ownerType: 'CONSUMER',
			createdAt: '2025-03-18T10:09:28.544Z',
			comment: 'DEFAULT',
			walletBalance: '2505',
			accounts: {
				ETH: {
					accountId: 'dfdsfsdfsd',
					parentWalletId: 'sdfsdfsdfs',
					currency: 'ETH',
					ownerId: 'sdfsdfsdfds',
					ownerType: 'CONSUMER',
					createdAt: '2025-03-18T10:09:28.511Z',
					availableBalance: {
						amount: '0',
						currency: 'wei',
						hAmount: '0.0',
						fiatEquivalentBalance: '0',
						fiatCurrency: 'EUR',
						hFiatEquivalentBalance: '0',
						rate: '2357.7',
					},
					linkedCardId: 'UNLINKED',
					blockchainDepositAddress: 'dsfsdfsdfsdf',
					blockchainNetwork: {
						name: 'Ethereum',
						network: 'Ethereum',
					},
					status: 'ACTIVE',
					permissions: ['CUSTODY', 'TRADE', 'INTER', 'INTRA'],
					enriched: true,
					blockchainNetworks: [],
					multiChainSupport: false,
				},
				EUR: {
					accountId: 'fdsfdsfsdf',
					parentWalletId: 'sdfdsf-1796-fsdfsd-dsfsdfsd-sdfsd',
					currency: 'EUR',
					ownerId: 'sdfsdf-sdfsd-46e7-b979-sdfsfdf',
					ownerType: 'CONSUMER',
					createdAt: '2025-03-18T10:09:28.510Z',
					availableBalance: {
						amount: '293',
						currency: 'cents',
						hAmount: '2.93',
						fiatEquivalentBalance: '293',
						fiatCurrency: 'EUR',
						hFiatEquivalentBalance: '2.93',
						rate: '1',
					},
					linkedCardId: 'sdfdsfd-bf30-sdfsd-bec9-fsfdsd',
					linkedBankAccountId: 'EUR07146956862724',
					status: 'ACTIVE',
					permissions: ['CUSTODY', 'TRADE', 'INTER', 'INTRA'],
					enriched: true,
					bankingDetails: {
						currency: 'EUR',
						status: 'ACTIVE',
						internalAccountId: 'EUR0434343334',
						bankCountry: 'MT',
						bankAddress: 'Level 3, 137 Spinola Road St. Julian’s STJ 3011',
						iban: 'MT35CF423r4343rfedw5',
						bic: 'CFTEMTM1',
						accountNumber: 'dsfsdsfdsfd',
						bankName: 'OpenPayd',
						bankAccountHolderName: 'GERMAN BLASCO SAEZ',
						provider: 'BBS',
						paymentType: null,
						domestic: false,
						routingCodeEntries: [],
						payInReference: null,
						bban: null,
					},
					blockchainNetworks: [],
					multiChainSupport: false,
				},
				USDC: {
					accountId: 'dfsdfsfsdfds',
					parentWalletId: 'fdsfdsfds-1796-sdfsdfsd-8674-sdfsdfsdf',
					currency: 'USDC',
					ownerId: 'sdfsdf-4231-46e7-sdfsdf-dsfsdfsdfsd',
					ownerType: 'CONSUMER',
					createdAt: '2025-03-18T10:09:28.512Z',
					availableBalance: {
						amount: '0',
						currency: 'cents',
						hAmount: '0',
						fiatEquivalentBalance: '0',
						fiatCurrency: 'EUR',
						hFiatEquivalentBalance: '0',
						rate: '0.8846',
					},
					linkedCardId: 'UNLINKED',
					blockchainDepositAddress: 'fdsfdsdsfsfdfsdfsdfsdfsd',
					blockchainNetwork: {
						name: 'USD Coin (Polygon)',
						network: 'Polygon',
						type: 'ERC20',
						contractAddress: 'sdfsdfsdsdfdssdsdf',
					},
					status: 'ACTIVE',
					permissions: ['CUSTODY', 'TRADE', 'INTER', 'INTRA'],
					enriched: true,
					blockchainNetworks: [
						{
							name: 'USD Coin',
							network: 'Ethereum',
							type: 'ERC20',
							contractAddress: 'sdfsdfdsfd',
						},
						{
							name: 'USD Coin (Polygon)',
							network: 'Polygon',
							type: 'ERC20',
							contractAddress: 'sdfdsfsdfdfsdsdfsfdsdf',
						},
					],
					multiChainSupport: true,
				},
				BNB: {
					accountId: 'sdfsdfsdf',
					parentWalletId: 'ddfdf-sdfs-4642-8674-sdfsdfsd',
					currency: 'BNB',
					ownerId: 'assdafsdafdd-4231-46e7-b979-sdfsdfsd',
					ownerType: 'CONSUMER',
					createdAt: '2025-03-18T10:09:28.511Z',
					availableBalance: {
						amount: '36474164133738601',
						currency: 'wei',
						hAmount: '0.036474164133738601',
						fiatEquivalentBalance: '2212',
						fiatCurrency: 'EUR',
						hFiatEquivalentBalance: '22.12',
						rate: '606.59',
					},
					linkedCardId: 'UNLINKED',
					blockchainDepositAddress: 'dfdfdfdfdfd',
					blockchainNetwork: {
						name: 'Binance Coin (BSC)',
						network: 'Binance_Smart_Chain',
					},
					status: 'ACTIVE',
					permissions: ['CUSTODY', 'TRADE', 'INTER', 'INTRA'],
					enriched: true,
					blockchainNetworks: [
						{
							name: 'Binance Coin (BSC)',
							network: 'Binance_Smart_Chain',
						},
					],
					multiChainSupport: false,
				},
				POL: {
					accountId: 'fdfdfdfd',
					parentWalletId: 'dfdfdfdf-1796-4642-8674-dfdfdfdfd',
					currency: 'POL',
					ownerId: 'dfdfdfd-4231-46e7-dfdfdfd-dfdfdfd',
					ownerType: 'CONSUMER',
					createdAt: '2025-03-18T10:09:28.512Z',
					availableBalance: {
						amount: '0',
						currency: 'wei',
						hAmount: '0.0',
						fiatEquivalentBalance: '0',
						fiatCurrency: 'EUR',
						hFiatEquivalentBalance: '0',
						rate: '0.22343',
					},
					linkedCardId: 'UNLINKED',
					blockchainDepositAddress: 'fdfdfddfdfdfdfdfdf',
					blockchainNetwork: {
						name: 'Matic Token (Polygon)',
						network: 'Polygon',
					},
					status: 'ACTIVE',
					permissions: ['CUSTODY', 'TRADE', 'INTER', 'INTRA'],
					enriched: true,
					blockchainNetworks: [
						{
							name: 'Matic Token (Polygon)',
							network: 'Polygon',
						},
					],
					multiChainSupport: false,
				},
				BTC: {
					accountId: 'dfdfdfdfd',
					parentWalletId: 'dfdfdfdf-1796-dfdfd-8674-dfdfdfd',
					currency: 'BTC',
					ownerId: 'dfdfdfd-4231-46e7-dfdfd-dfdfdfd',
					ownerType: 'CONSUMER',
					createdAt: '2025-03-18T10:09:28.512Z',
					availableBalance: {
						amount: '0',
						currency: 'satoshis',
						hAmount: '0.00000000',
						fiatEquivalentBalance: '0',
						fiatCurrency: 'EUR',
						hFiatEquivalentBalance: '0',
						rate: '97987',
					},
					linkedCardId: 'UNLINKED',
					blockchainDepositAddress: 'dfdfdfddfdf',
					blockchainNetwork: {
						name: 'Bitcoin',
						network: 'Bitcoin',
					},
					status: 'ACTIVE',
					permissions: ['CUSTODY', 'TRADE', 'INTER', 'INTRA'],
					enriched: true,
					blockchainNetworks: [
						{
							name: 'Bitcoin',
							network: 'Bitcoin',
						},
					],
					multiChainSupport: false,
				},
			},
		},
	}).as('strigaWallets')
}

function interceptStrigaAccounts() {
	cy.intercept('GET', `${API_BASE_URL}/striga/accounts/fdsfdsfsdf`, {
		statusCode: 200,
		body: {
			accountId: 'dsfsdfsdrf435r34d453',
			parentWalletId: 'd543d345-d345d43-d345-d34534-d345345',
			currency: 'EUR',
			ownerId: 'f354f34-df34-46e7-f345-f354f34',
			ownerType: 'CONSUMER',
			createdAt: '2025-03-18T10:09:28.510Z',
			availableBalance: {
				amount: '293',
				currency: 'cents',
				hAmount: '2.93',
				fiatEquivalentBalance: '293',
				fiatCurrency: 'EUR',
				hFiatEquivalentBalance: '2.93',
				rate: '1',
			},
			linkedCardId: 'f35353f-f35f354-f3553f-f3453-f355f34',
			linkedBankAccountId: 'EUR0714545454862724',
			status: 'ACTIVE',
			permissions: ['CUSTODY', 'TRADE', 'INTER', 'INTRA'],
			enriched: true,
			bankingDetails: {
				currency: 'EUR',
				status: 'ACTIVE',
				internalAccountId: 'EUR0734476238',
				bankCountry: 'MT',
				bankAddress: 'Level 3, 137 Spinola Road St. Julian’s STJ 3011',
				iban: 'My435t3453453000004424375',
				bic: 'CFTEMTM1',
				accountNumber: '0000000000044432432',
				bankName: 'OpenPayd',
				bankAccountHolderName: 'GERMAN BLASCO SAEZ',
				provider: 'BBS',
				paymentType: null,
				domestic: false,
				routingCodeEntries: [],
				payInReference: null,
				bban: null,
			},
			blockchainNetworks: [],
			multiChainSupport: false,
		},
	}).as('strigaAccounts')
}

describe('template spec', () => {
	beforeEach(() => {
		window.localStorage.setItem('lang', 'en')
		window.localStorage.setItem('token', 'test')
		window.localStorage.setItem('refresh-token', 'test')
		window.sessionStorage.setItem('hasEnteredPinCode', 'true')
		window.localStorage.setItem('onboard-CUSTODIAL-pass', 'true')

		interceptFixerSuccess()
		interceptLoginSuccess()
		interceptGetUserSuccess()
		interceptRefreshSuccess()
		interceptStrigaHasAccessSuccess()
		interceptGetUserSuccessWaitingListPassed()
		interceptStrigaWallets()
		interceptStrigaAccounts()

		cy.visit('/tabs/crypto')
	})

	it('should display the crypto page', () => {
		cy.url().should('include', '/tabs/crypto')
	})

	it('should detect the balance and test the hide balance function', () => {
		cy.get('.crypto__info--text.h7.semi-bold').should('be.visible').and('have.text', 'My balance')
		cy.get('.crypto__info--balance .h6.extra-bold').should('be.visible').and('have.text', '€22.12')
		cy.get('.crypto__info--balance .icon-eye-crossed').should('be.visible').click()

		cy.get('.crypto__info--balance .h6.extra-bold').should('be.visible').and('have.text', '€*******')
		cy.get('.crypto__info--balance .icon-eye-crossed').should('not.exist')
		cy.get('.crypto__info--balance .icon-eye').should('be.visible').click()

		cy.get('.crypto__info--balance .h6.extra-bold').should('be.visible').and('have.text', '€22.12')
		cy.get('.crypto__info--balance .icon-eye').should('not.exist')
		cy.get('.crypto__info--balance .icon-eye-crossed').should('be.visible')
	})

	it('should detect the BUY button, its title, icon and redirect correctly when clicked', () => {
		cy.get('.crypto__actions--button .icon-plus').closest('.crypto__actions--button').as('buyButtonContainer')

		cy.get('@buyButtonContainer').find('span.h7.semi-bold').should('be.visible').and('have.text', 'BUY')

		cy.get('@buyButtonContainer').find('button.purple-rounded-button').should('be.visible').and('be.enabled').click()

		cy.url().should('include', 'tabs/crypto/buy/select')
	})

	it('should detect the SELL button, its title, icon and redirect correctly when clicked', () => {
		cy.get('.crypto__actions--button .icon-minus').closest('.crypto__actions--button').as('sellButtonContainer')

		cy.get('@sellButtonContainer').find('span.h7.semi-bold').should('be.visible').and('have.text', 'SELL')

		cy.get('@sellButtonContainer').find('button.purple-rounded-button').should('be.visible').and('be.enabled').click()

		cy.url().should('include', 'tabs/crypto/sell/select')
	})

	it('should detect the SEND button, its title, icon and redirect correctly when clicked', () => {
		cy.get('.crypto__actions--button .icon-send').closest('.crypto__actions--button').as('sendButtonContainer')

		cy.get('@sendButtonContainer').find('span.h7.semi-bold').should('be.visible').and('have.text', 'SEND')

		cy.get('@sendButtonContainer').find('button.purple-rounded-button').should('be.visible').and('be.enabled').click()

		cy.url().should('include', 'tabs/crypto/send/select')
	})

	it('should detect the RECEIVE button, its title, icon and redirect correctly when clicked', () => {
		cy.get('.crypto__actions--button .icon-receive').closest('.crypto__actions--button').as('receiveButtonContainer')

		cy.get('@receiveButtonContainer').find('span.h7.semi-bold').should('be.visible').and('have.text', 'RECEIVE')

		cy.get('@receiveButtonContainer').find('button.purple-rounded-button').should('be.visible').and('be.enabled').click()

		cy.url().should('include', 'tabs/crypto/receive/select')
	})

	it('should detect the title my assets and identify the BNB asset', () => {
		cy.get('.my-assets > span.h7.extra-bold').should('be.visible').and('have.text', 'My assets')

		cy.wait(300)
		cy.contains('.asset-card__token--symbol .h7.extra-bold', 'BNB')
			.closest('.asset-card')
			.then(($bnbCard) => {
				cy.wrap($bnbCard).find('.asset-card__balance .h7.extra-bold').should('be.visible').and('have.text', '0.036474164133738601')
				cy.wrap($bnbCard).find('.asset-card__balance .h8').should('be.visible').and('have.text', '€22.12')
				cy.wrap($bnbCard).click()
				cy.url().should('include', 'tabs/crypto/bsc/NATIVE')
			})
	})

	it('Should go to the buy section, select the token to buy and verify the buy form', () => {
		cy.get('.crypto__actions--button .icon-plus').closest('.crypto__actions--button').as('buyButtonContainer')

		cy.get('@buyButtonContainer').find('button.purple-rounded-button').should('be.visible').and('be.enabled').click()

		cy.url().should('include', 'tabs/crypto/buy/select')

		cy.get('.my-assets > span.h7.extra-bold').should('be.visible').and('have.text', 'My assets')

		cy.get('main.token-selector').find('.base-card.clickable.asset-card').should('be.visible').first().should('be.visible').click()

		cy.url().should('include', 'tabs/crypto/striga/buying')

		cy.get('header .p.extra-bold').should('be.visible').and('have.text', 'Buy asset')

		cy.get('.switcher button.active').should('be.visible').and('have.text', 'Buy')

		cy.get('.amount__input').should('be.visible').clear().type('10').should('have.value', '€ 10')

		cy.get('.iban-account__text').should('be.visible').and('contain', 'Buying').and('contain', '(Ethereum)')

		cy.get('.account-tab__left__description_top').should('be.visible').should('be.visible').and('contain', 'ETH account')

		cy.get('.account-tab__left__description_bottom').should('be.visible').and('contain', 'Current balance:').and('contain', '0.0 ETH')

		cy.get('.iban-account__text').should('be.visible').and('contain', 'With').and('contain', '(vIBAN account)')

		cy.get('.account-tab__left__description_top').should('be.visible').and('contain', 'Pay with vIBAN account')

		cy.get('.account-tab .account-tab__left__description_bottom')
			.should('be.visible')
			.and('contain', 'Current balance:')
			.and('contain', '2.93')

		cy.get('.block-warning__text').should('be.visible').and('have.text', 'The amount is lower than the buying MIN of 20.00 EUR')

		cy.get('.primary-button').should('be.visible')
	})

	it('Should go to the sell section, select the token to sell and verify the sell form', () => {
		cy.get('.crypto__actions--button .icon-minus').closest('.crypto__actions--button').as('sellButtonContainer')

		cy.get('@sellButtonContainer').find('button.purple-rounded-button').should('be.visible').and('be.enabled').click()

		cy.url().should('include', 'tabs/crypto/sell/select')

		cy.get('main.token-selector').find('.base-card.clickable.asset-card').should('be.visible').first().should('be.visible').click()

		cy.url().should('include', 'tabs/striga/crypto/selling')

		cy.get('header .p.extra-bold').should('be.visible').and('have.text', 'Sell asset')

		cy.get('.switcher button.active').should('be.visible').and('contain', 'Sell')

		cy.get('.amount__input').should('be.visible').clear().type('0.001').should('have.value', '0.001 ETH')

		cy.get('.iban-account__text').should('be.visible').and('contain', 'Selling').and('contain', '(Ethereum)')

		cy.get('.account-tab__left__description_top').should('be.visible').should('be.visible').and('contain', 'ETH account')

		cy.get('.account-tab__left__description_bottom').should('be.visible').and('contain', 'Current balance:').and('contain', '0.0 ETH')

		cy.get('.iban-account__text').should('be.visible').and('contain', 'Receive in').and('contain', '(vIBAN account)')

		cy.get('.account-tab__left__description_top').should('be.visible').and('contain', 'vIBAN account')

		cy.get('.account-tab .account-tab__left__description_bottom')
			.should('be.visible')
			.and('contain', 'Current balance:')
			.and('contain', '2.93')

		cy.get('.block-warning__text').should('be.visible').and('have.text', 'The amount is lower than the selling MIN of 20.00 EUR')

		cy.get('.primary-button').should('be.visible')
	})

	it('Should go to the send page, select the token to send and verify the send page', () => {
		cy.get('.crypto__actions--button .icon-send').closest('.crypto__actions--button').as('sendButtonContainer')

		cy.get('@sendButtonContainer').find('button.purple-rounded-button').should('be.visible').and('be.enabled').click()

		cy.url().should('include', 'tabs/crypto/send/select')

		cy.get('main.token-selector').find('.base-card.clickable.asset-card').should('be.visible').first().should('be.visible').click()

		cy.url().should('include', 'tabs/striga/selectBeneficiary')

		cy.get('header .p.extra-bold').should('be.visible').and('have.text', 'Send')

		cy.get('.blue-card-button')
			.first()
			.should('be.visible')
			.find('.blue-card-button__content--title.h7')
			.should('have.text', 'Select from existing whitelist')

		cy.get('.blue-card-button')
			.eq(1)
			.should('be.visible')
			.find('.blue-card-button__content--title.h7')
			.should('have.text', 'Add a new recipient')
	})

	it('Should go to the receive page, select the token to receive and verify the receive page', () => {
		cy.get('.crypto__actions--button .icon-receive').closest('.crypto__actions--button').as('receiveButtonContainer')

		cy.get('@receiveButtonContainer').find('button.purple-rounded-button').should('be.visible').and('be.enabled').click()

		cy.url().should('include', 'tabs/crypto/receive/select')

		cy.get('main.token-selector').find('.base-card.clickable.asset-card').should('be.visible').first().should('be.visible').click()

		cy.url().should('include', 'tabs/crypto/receive')

		cy.get('header .extra-bold').should('be.visible').and('have.text', 'Deposit Cryptocurrency')

		cy.get('.receive-card__qr svg').should('be.visible')

		cy.get('.receive-card__data .h8.extra-bold').should('be.visible').and('have.text', 'Deposit Address')

		cy.get('.receive-card__data--address .h7.extra-bold').should('be.visible').and('have.text', 'dsfsdfsdfsdf')

		cy.get('.receive-card__data--address .icon-copy').should('be.visible')

		cy.get('.asset-selector__name.h7.extra-bold div:first-child').should('be.visible').and('have.text', 'ETH')

		cy.get('.asset-selector__name_type').should('be.visible').and('have.text', 'Ethereum')

		cy.get('.asset-selector__dropdown.icon-dropdown').should('be.visible')

		cy.get('.asset-selector__info_text')
			.should('be.visible')
			.and('contain', 'Chain information: Send only to Ethereum network to this address.')
			.and('contain', 'Sending other assets may result in permanentloss.')

		cy.get('.receive__info--arrival .h8.semi-bold').first().should('be.visible').and('have.text', 'Expected arrival')

		cy.get('.receive__info--arrival .h8.semi-bold').eq(1).should('be.visible').and('have.text', '10 Seconds - 3 Minutes')
	})
})
