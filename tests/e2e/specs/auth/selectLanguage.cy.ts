/// <reference types="cypress" />

import { viewports } from '../../support/e2e'

describe('Visit select language page', () => {

	beforeEach(() => {
		cy.clearAllLocalStorage()
		cy.visit('/tabs/language')
	})

	viewports.forEach((viewport) => {
		describe(`on ${viewport.name} viewport`, () => {
			beforeEach(() => {
				cy.viewport(viewport.width, viewport.height)
			})

			it('should navigate to the select language page', () => {
				cy.url().should('include', '/tabs/language')
			})

			it('should select a language', () => {
				cy.clearAllLocalStorage()
				cy.get('.dropdown-menu').click()

				cy.wait(300)
				cy.get('.dropdown-menu__content--text').eq(2).click()
				cy.wait(300)

				cy.get('.dropdown-menu__content--text').should('not.be.visible')
			})

			it('should navigate to the login page', () => {
				cy.wait(300)
				cy.get('.primary-button').click()
				cy.url().should('include', '/log-in')
			})
		})
	})
})
