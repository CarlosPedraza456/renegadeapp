/// <reference types="cypress" />

import { API_BASE_URL, interceptCheckAccessFailure } from '../../support/interceptors'

function interceptForgotFailure() {
	cy.intercept('POST', `${API_BASE_URL}/auth/pass/forgot`, {
		statusCode: 404,
		body: { message: 'USER_NOT_EXIST', error: 'Not Found', statusCode: 404 },
	}).as('forgotFailure')
}

function interceptForgotSuccess() {
	cy.intercept('POST', `${API_BASE_URL}/auth/pass/forgot`, {
		statusCode: 204,
	}).as('forgotSuccess')
}

function interceptOTPFailure() {
	cy.intercept('POST', `${API_BASE_URL}/auth/check/otp`, {
		statusCode: 404,
		body: { message: 'USER_NOT_EXIST', error: 'Not Found', statusCode: 404 },
	}).as('otpFailure')
}

function interceptOTPSuccess() {
	cy.intercept('POST', `${API_BASE_URL}/auth/check/otp`, {
		statusCode: 201,
		body: { accessToken: 'test' },
	}).as('otpSuccess')
}

function fillOTPCodeForm(code = '123456') {
	for (let i = 0; i < code.length; i++) cy.get(`.code-input__input.${i}`).type(code[i])
}

describe('forgotPassword', () => {
	const viewports = [
		{ name: 'desktop', width: 1024, height: 768 },
		{ name: 'mobile', width: 412, height: 915 },
	]

	beforeEach(() => {
		window.localStorage.setItem('lang', 'en')

		cy.visit('/tabs/forgot-password')
	})

	viewports.forEach((viewport) => {
		describe(`on ${viewport.name} viewport`, () => {
			beforeEach(() => {
				cy.viewport(viewport.width, viewport.height)
			})

			it('should enter a non existing email', () => {
				interceptCheckAccessFailure()
				interceptForgotFailure()

				cy.get('input[name="email"]').type('test@test.com')

				cy.get('.primary-button').click()
				cy.wait('@forgotFailure').then(() => {
					cy.get('.error-modal').should('be.visible')
				})
			})

			it('should enter a non existing email', () => {
				interceptCheckAccessFailure()
				interceptForgotSuccess()

				cy.get('input[name="email"]').type('test@test.com')

				cy.get('.primary-button').click()
				cy.wait('@forgotSuccess').then(() => {
					cy.contains('Check your inbox').should('be.visible')
				})
			})

			it('should fill the OTP wrong', () => {
				interceptCheckAccessFailure()
				interceptForgotSuccess()
				interceptOTPFailure()

				cy.get('input[name="email"]').type('test@test.com')

				cy.get('.primary-button').click()
				cy.wait('@forgotSuccess').then(() => {
					cy.contains('Check your inbox').should('be.visible')
				})

				fillOTPCodeForm()
				cy.get('.primary-button').should('be.visible')
			})

			it('should fill the OTP success', () => {
				interceptCheckAccessFailure()
				interceptForgotSuccess()
				interceptOTPSuccess()

				cy.get('input[name="email"]').type('test@test.com')

				cy.get('.primary-button').click()
				cy.wait('@forgotSuccess').then(() => {
					cy.contains('Check your inbox').should('be.visible')
				})

				fillOTPCodeForm()
				cy.get('.primary-button').should('be.visible')
			})

			it('should change the password', () => {
				interceptCheckAccessFailure()
				interceptForgotSuccess()
				interceptOTPSuccess()

				cy.get('input[name="email"]').type('test@test.com')

				cy.get('.primary-button').click()
				cy.wait('@forgotSuccess').then(() => {
					cy.contains('Check your inbox').should('be.visible')
				})

				fillOTPCodeForm()
				cy.get('.primary-button').should('be.visible')

				// Test validation for Password field
				cy.get('input[name="pass1"]').clear().blur()
				cy.contains('is required').should('be.visible') // Validation for required

				cy.get('input[name="pass1"]').type('short').blur()
				cy.contains('must be greater than or equal to 12 characters').should('be.visible') // Validation for length

				cy.get('input[name="pass1"]').clear().type('InvalidPassdfkldjfdskfljdsfdkls').blur()
				cy.contains('Invalid password').should('be.visible') // Custom password validator

				cy.get('input[name="pass1"]').clear().type('ValidPassword-1cxvcdvcdvfdv').blur()
				cy.contains('Invalid password').should('not.exist') // Valid password

				// Test validation for Confirm Password field
				cy.get('input[name="pass2"]').clear().blur()
				cy.contains('is required').should('be.visible') // Validation for required

				// cy.get('input[name="pass2"]').type('DifferentPassword1').blur()
				// cy.contains('does not match').should('be.visible') // Validation for matching passwords
				//
				// cy.get('input[name="pass2"]').clear().type('ValidPassword-1cxvcdvcdvfdv').blur()
				// cy.contains('does not match').should('not.exist') // Matching passwords

				// Test show/hide password functionality
				cy.get('.icon-eye').click() // Click the show password button
				cy.get('input[name="pass1"]').should('have.attr', 'type', 'text') // Verify password is shown

				cy.get('.icon-eye-crossed').click() // Click the hide password button
				cy.get('input[name="pass1"]').should('have.attr', 'type', 'password') // Verify password is hidden

				// Final form submission
				cy.get('.primary-button').should('be.enabled') // Ensure the "Next" button is enabled when fields are valid
				cy.get('.primary-button').click() // Submit the form
			})
		})
	})
})
