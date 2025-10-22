/// <reference types="cypress" />

import { API_BASE_URL, interceptFixerSuccess, interceptGetUserSuccess, interceptLoginSuccess } from '../../support/interceptors'
import { viewports } from '../../support/e2e'
import { LogInAccessTokenResponse } from '../../../../src/models/auth'
import { ICheckAccessStrigaRes } from '../../../../src/models/striga/check-access.striga.interface'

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

describe('Settings', () => {
	beforeEach(() => {
		window.localStorage.setItem('lang', 'en')
		window.localStorage.setItem('token', 'test')
		window.localStorage.setItem('refresh-token', 'test')
		window.sessionStorage.setItem('hasEnteredPinCode', true)

		interceptFixerSuccess()
		interceptLoginSuccess()
		interceptGetUserSuccess()
		interceptRefreshSuccess()
		interceptStrigaHasAccessSuccess()

		cy.visit('/tabs/settings')
	})

	viewports.forEach((viewport) => {
		describe(`on ${viewport.name} viewport`, () => {
			beforeEach(() => {
				window.localStorage.setItem('token', 'test')
				window.localStorage.setItem('refresh-token', 'test')
				window.sessionStorage.setItem('hasEnteredPinCode', true)
				cy.viewport(viewport.width, viewport.height)
			})

			it('should stay in the settings page', () => {
				window.localStorage.setItem('token', 'test')
				window.localStorage.setItem('refresh-token', 'test')
				window.sessionStorage.setItem('hasEnteredPinCode', true)

				cy.url().should('include', '/tabs/settings')
			})

			it('should navigate to the update language page and update language and back to settings', () => {
				cy.contains('p.item__left__title', 'Change language').click()
				cy.url().should('include', '/tabs/settings/lenguage')
				cy.get('.dropdown-menu').click()

				cy.get('.dropdown-menu__content--text').eq(2).click()

				cy.get('.primary-button').click()
				cy.get('.dropdown-menu').click()
				cy.get('.dropdown-menu__content--text').eq(1).click()

				cy.get('.primary-button').click()
				cy.get('.dropdown-menu__content--text').should('not.be.visible')

				cy.get('button').eq(1).click({
					multiple: true,
				})
				cy.url().should('include', '/tabs/settings')
			})

			it('should navigate to the view profile, check the form is not empty and back to settings', () => {
				cy.contains('p.item__left__title', 'View profile').click()

				cy.get('input[name="Dateofbirth"]').invoke('val').should('be.a', 'string').and('not.be.empty')
				cy.get('input[name="email"]').invoke('val').should('be.a', 'string').and('not.be.empty')
				cy.get('input[name="Country"]').invoke('val').should('be.a', 'string').and('not.be.empty')
				cy.get('input[name="addressline1"]').invoke('val').should('be.a', 'string').and('not.be.empty')
				cy.get('input[name="City"]').invoke('val').should('be.a', 'string').and('not.be.empty')
				cy.get('input[name="Phonenumber"]').invoke('val').should('be.a', 'string').and('not.be.empty')

				cy.get('button').eq(1).click({
					multiple: true,
				})
				cy.url().should('include', '/tabs/settings')
			})

			it('should open delete modal, close and open customer support window', () => {
				cy.contains('p.item__left__title', 'Delete account').click()

				cy.get('.secondary-button').click()

				cy.contains('p.item__left__title', 'Delete account').click()

				cy.window().then((win) => {
					cy.stub(win, 'open').as('windowOpen')
				})

				cy.get('.primary-button').click()

				cy.get('@windowOpen').should(
					'be.called',
					encodeURI('https://myrenegade.freshdesk.com/support/tickets/new'),
					'_system',
					'location=yes'
				)
			})

			it('should navigate to the documents, then to the legal Rights and open link', () => {
				cy.contains('p.item__left__title', 'Documents').click()

				cy.url().should('include', '/tabs/settings/documents')

				cy.get('.documents__items .item').eq(2).click()
				cy.url().should('include', '/tabs/settings/documents/legalrights')

				cy.window().then((win) => {
					cy.stub(win, 'open').as('windowOpen')
				})
				cy.wait(300)

				cy.get('.legalRights__items>div>.item').eq(0).click({
					force: true,
				})
				cy.wait(300)
				cy.get('@windowOpen').should('be.called', encodeURI('https://myrenegade.net/home/general'), '_system', 'location=yes')

				cy.wait(300)
				cy.get('.back-button').eq(0).click({
					multiple: true,
					force: true,
				})
				cy.get('.back-button').eq(0).click({
					multiple: true,
					force: true,
				})
			})

			it('should navigate to the documents, then to the privacy policy and open link', () => {
				cy.contains('p.item__left__title', 'Documents').click()

				cy.url().should('include', '/tabs/settings/documents')

				cy.get('.documents__items .item').eq(1).click()
				cy.url().should('include', '/tabs/settings/documents/privacypolicy')

				cy.window().then((win) => {
					cy.stub(win, 'open').as('windowOpen')
				})
				cy.get('.privacy-policy__items .item').first().click({
					force: true,
				})

				cy.get('@windowOpen').should('be.called', encodeURI('https://myrenegade.net/home/privacy'), '_system', 'location=yes')

				cy.get('.back-button').eq(0).click({
					multiple: true,
					force: true,
				})
				cy.get('.back-button').eq(0).click({
					multiple: true,
					force: true,
				})
			})

			it('should navigate to the documents, then to the terms and conditions and open link', () => {
				cy.contains('p.item__left__title', 'Documents').click()

				cy.url().should('include', '/tabs/settings/documents')

				cy.get('.documents__items .item').first().click()
				cy.url().should('include', '/tabs/settings/documents/termsandconditions')

				cy.window().then((win) => {
					cy.stub(win, 'open').as('windowOpen')
				})
				cy.get('.termsandconditions__items .item').first().click({
					force: true,
				})

				cy.get('@windowOpen').should('be.called', encodeURI('https://myrenegade.net/home/terms'), '_system', 'location=yes')

				cy.get('.back-button').eq(0).click({
					multiple: true,
					force: true,
				})
				cy.get('.back-button').eq(0).click({
					multiple: true,
					force: true,
				})
			})

			it('should navigate to the notification, enable and disable notification and back to settings', () => {
				cy.contains('p.item__left__title', 'Notification').click()
				cy.get('.container__notification__item').dblclick('bottomRight')
				cy.get('.back-button').eq(0).click({
					multiple: true,
					force: true,
				})
			})

			it('should open customer support modal, open windows: support, faq, landing, close modal ', () => {
				cy.contains('p.item__left__title', 'Customer support').click()

				cy.window().then((win) => {
					cy.stub(win, 'open').as('windowOpen')
				})

				cy.get('.primary-button').click()

				cy.get('@windowOpen').should(
					'be.called',
					encodeURI('https://myrenegade.freshdesk.com/support/tickets/new'),
					'_system',
					'location=yes'
				)

				cy.contains('p.item__left__title', 'Customer support').click()
				cy.get('.modal__content__text__faq').click()

				cy.get('@windowOpen').should('be.called', encodeURI('https://myrenegade.net/home/faq'), '_system', 'location=yes')

				cy.contains('p.item__left__title', 'Customer support').click()
				cy.get('.modal__content__text__website').click()

				cy.get('@windowOpen').should('be.called', encodeURI('https://myrenegade.net/home/landing'), '_system', 'location=yes')

				cy.contains('p.item__left__title', 'Customer support').click()
				cy.get('.modal__button__back').click()
			})

			it('should open change currency page, change currency, close ', () => {
				cy.contains('p.item__left__title', 'Change currency').click()
				cy.url().should('include', '/tabs/settings/change-currency')

				cy.get('.dropdown-menu').click()

				cy.get('.dropdown-menu__content--text').eq(0).click()

				cy.get('.primary-button').click()
				cy.get('.back-button').eq(0).click({
					multiple: true,
					force: true,
				})
			})

			it('should open gas fee modal, check no empty, close modal ', () => {
				cy.contains('p.item__left__title', 'Web3 Card Fees').click()
				cy.get('.fees-lines').should('not.be.empty')
				cy.get('.fees-button').click()
			})

			it('should open log out modal, close and log out', () => {
				cy.contains('p.item__left__title', 'Log Out').click()
				cy.get('.secondary-button').click()

				cy.contains('p.item__left__title', 'Log Out').click()
				cy.get('.primary-button').click()
				cy.url().should('include', '/tabs/log-in')
			})
		})
	})
})
