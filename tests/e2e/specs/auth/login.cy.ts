/// <reference types="cypress" />

import {
	interceptCheckAccessFailure,
	interceptFixerFailure,
	interceptFixerSuccess,
	interceptGetUserSuccess,
	interceptLoginSuccess,
	interceptLoginUserNotFound,
} from '../../support/interceptors'
import { viewports } from '../../support/e2e'

describe('Visit login page', () => {

	beforeEach(() => {
		window.localStorage.setItem('lang', 'en')

		interceptFixerFailure()
		interceptCheckAccessFailure()

		cy.visit('/tabs/log-in')
	})

	viewports.forEach((viewport) => {
		describe(`on ${viewport.name} viewport`, () => {
			beforeEach(() => {
				cy.viewport(viewport.width, viewport.height)
			})

			it('should navigate to the login page', () => {
				cy.url().should('include', '/tabs/log-in')
			})

			it('should fill log in and password fields', () => {
				cy.get('#email').type('test@test.com')
				cy.get('#current-password').type('Password-1234')

				cy.get('.primary-button').should('be.enabled')
			})

			it('should fill log in and password fields (invalid form)', () => {
				cy.get('#email').type('test@te')
				cy.get('#current-password').type('Password-1234')

				cy.get('.primary-button').should('be.disabled')
			})

			it('user does not exist', () => {
				interceptLoginUserNotFound()

				cy.get('#email').type('test@test.com')
				cy.get('#current-password').type('Password-1234')

				cy.get('.primary-button').click()

				cy.wait('@loginUserNotFound').then(() => {
					cy.get('.error-modal__describe').should('be.visible')
				})
			})

			it('Logs in successfully', () => {
				interceptFixerSuccess()
				interceptLoginSuccess()
				interceptGetUserSuccess()

				cy.get('#email').type('test@test.com')
				cy.get('#current-password').type('Password-1234')

				cy.get('.primary-button').click()

				cy.wait('@loginSuccess').then(() => {
					cy.url().should('include', '/tabs/pin-code')
				})
			})

			it('should navigate to the register page', () => {
				cy.get('#email').type('test@test.com')

				cy.get('.log-in__sign-up__link', { timeout: 60000 }).click()
				cy.url().should('include', '/sign-up')
			})
		})
	})
})
