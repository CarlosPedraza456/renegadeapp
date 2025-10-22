/// <reference types="cypress" />

import { API_BASE_URL, interceptCheckAccessFailure, interceptGetUserSuccess } from '../../support/interceptors'
import { viewports } from '../../support/e2e'
import { paste } from '../../support/commands'

function interceptExistingEmailSuccess() {
	cy.intercept('POST', `${API_BASE_URL}/email/check/existing`, {
		statusCode: 201,
		body: { success: false },
	}).as('checkExistingEmailSuccess')
}

function interceptExistingEmailFailure() {
	cy.intercept('POST', `${API_BASE_URL}/email/check/existing`, {
		statusCode: 201,
		body: { success: true },
	}).as('checkExistingEmailFailure')
}

function interceptExistingPhoneSuccess() {
	cy.intercept('POST', `${API_BASE_URL}/sms/check/existing`, {
		statusCode: 201,
		body: { success: false },
	}).as('checkExistingEmailSuccess')
}

function interceptExistingPhoneFailure() {
	cy.intercept('POST', `${API_BASE_URL}/sms/check/existing`, {
		statusCode: 201,
		body: { success: true },
	}).as('checkExistingEmailFailure')
}

function interceptSendOtp() {
	cy.intercept('POST', `${API_BASE_URL}/email/send/otp`, {
		statusCode: 204,
	}).as('sendOtp')
}

function interceptCheckOtpSuccess() {
	cy.intercept('POST', `${API_BASE_URL}/email/check/otp`, {
		statusCode: 204,
	}).as('checkOtpSuccess')
}

function interceptCheckOtpFailure() {
	cy.intercept('POST', `${API_BASE_URL}/email/check/otp`, {
		statusCode: 403,
	}).as('checkOtpFailure')
}

function interceptSignUpSuccess() {
	cy.intercept('POST', `${API_BASE_URL}/auth/sign-up`, {
		statusCode: 200,
	}).as('signUpSuccess')
}

function interceptLogInSuccess() {
	cy.intercept('POST', `${API_BASE_URL}/auth/login`, {
		statusCode: 200,
		body: {
			refreshToken: 'refreshToken',
			accessToken: 'accessToken',
		},
	}).as('logInSuccess')
}

function interceptChangePinSuccess() {
	cy.intercept('PATCH', `${API_BASE_URL}/users/*`, {
		statusCode: 200,
	}).as('changePinSuccess')
}

function fillBasicInfoForm() {
	interceptExistingEmailSuccess()
	interceptExistingPhoneSuccess()

	cy.get('input[name="email"]').type('test@test.com')
	cy.get('input[name="phone"]').type('34666666666')
	cy.get('input[name="dateOfBirth"]').type('1999-10-29')
	cy.get('input[name="firstName"]').type('test')
	cy.get('input[name="lastName"]').type('test')

	cy.get('.primary-button').should('be.enabled')
}

function fillAddressForm() {
	cy.get('.dropdown-menu__title').click()
	cy.get('input[type="search"]').type('spain')
	cy.get('.dropdown-menu__content > .h7').click()

	cy.get('input[name="city"]').type('madrid')
	cy.get('input[name="addressLine1"]').type('Calle falsa 123')
	cy.get('input[name="addressLine2"]').type('test')
	cy.get('input[name="postalCode"]').type('28039')

	cy.get('.primary-button').should('be.enabled')

	cy.get('input[name="region"]').type('test')
	cy.get('.primary-button').should('be.enabled')
}

function fillOTPCodeForm() {
	cy.get('.code-input__input.0').type('1')
	cy.get('.code-input__input.1').type('2')
	cy.get('.code-input__input.2').type('3')
	cy.get('.code-input__input.3').type('4')
	cy.get('.code-input__input.4').type('5')
	cy.get('.code-input__input.5').type('6')
}

function fillPasswordForm() {
	cy.get('input[name="password"]').type('Password-1234')
	cy.get('input[name="password_confirm"]').type('Password-1234')
}

function fillPrivacyPolicyForm() {
	cy.contains('Terms and conditions').click()
	cy.get('.sign-up__terms-and-conditions__actions__cancel').should('be.visible')
	cy.get('.sign-up__terms-and-conditions__actions__cancel').click()

	cy.contains('Privacy policy').click()
	cy.get('.sign-up__terms-and-conditions__actions__cancel').should('be.visible')
	cy.get('.sign-up__terms-and-conditions__actions__cancel').click()
}

describe('Visit select language page', () => {
	beforeEach(() => {
		window.localStorage.setItem('lang', 'en')

		interceptCheckAccessFailure()

		cy.visit('/tabs/sign-up')
	})

	viewports.forEach((viewport) => {
		describe(`on ${viewport.name} viewport`, () => {
			beforeEach(() => {
				cy.viewport(viewport.width, viewport.height)
			})

			it('should navigate to the register page', () => {
				cy.url().should('include', '/tabs/sign-up')
			})

			it('should fill basic details form', () => {
				fillBasicInfoForm()
			})

			it('should show validation errors when fields are invalid in Basic info', () => {
				interceptExistingEmailFailure()
				interceptExistingPhoneFailure()

				// Email field validation
				cy.get('input[name="email"]').clear().blur()
				cy.contains('is required').should('be.visible')

				cy.get('input[name="email"]').type('invalid-email').blur()
				cy.contains('Please enter a valid email').should('be.visible')

				interceptExistingEmailFailure()
				cy.get('input[name="email"]').clear().type('test@test.com').blur()
				cy.contains('already registered').should('be.visible')

				// Phone field validation
				cy.get('input[name="phone"]').clear().blur()
				cy.contains('This field is not valid').should('be.visible')

				cy.get('input[name="phone"]').type('invalid-phone').blur()
				cy.contains('This field is not valid').should('be.visible')

				interceptExistingPhoneFailure()
				cy.get('input[name="phone"]').clear().type('34666666666').blur()
				cy.contains('already registered').should('be.visible')

				// Date of Birth validation
				cy.get('input[name="dateOfBirth"]').clear().blur()
				cy.contains('is required').should('be.visible')

				cy.get('input[name="dateOfBirth"]').type('2020-10-29').blur()
				cy.contains('If you are under the age of 18, please refrain from using this service').should('be.visible')

				// First Name field validation
				cy.get('input[name="firstName"]').clear().blur()
				cy.contains('is required').should('be.visible')

				cy.get('input[name="firstName"]').type('A').blur()
				cy.contains('must be between 2 and 40 characters').should('be.visible')

				cy.get('input[name="firstName"]').clear().type('Invalid@123').blur()
				cy.contains('must contain only latin characters').should('be.visible')

				// Last Name field validation
				cy.get('input[name="lastName"]').clear().blur()
				cy.contains('is required').should('be.visible')

				cy.get('input[name="lastName"]').type('A').blur()
				cy.contains('must be between 2 and 40 characters.').should('be.visible')

				cy.get('input[name="lastName"]').clear().type('Invalid@123').blur()
				cy.contains('must contain only latin characters').should('be.visible')

				cy.get('.primary-button').should('not.be.enabled')
			})

			it('should fill address form', () => {
				fillBasicInfoForm()
				cy.get('.primary-button').click()

				fillAddressForm()
			})

			it('should validate all form rules in the address form', () => {
				// Intercept any necessary API calls
				fillBasicInfoForm()
				cy.get('.primary-button').click() // Proceed to the address form

				// City field validation
				cy.get('input[name="city"]').clear().blur()
				cy.contains('is required').should('be.visible')

				cy.get('input[name="city"]').type('A').blur()
				cy.contains('must be between 2 and 64 characters').should('be.visible')

				cy.get('input[name="city"]').clear().type('Invalid123@').blur()
				cy.contains('must contain only latin characters').should('be.visible')

				cy.get('input[name="city"]').clear().type('Madrid').blur()

				// Region field validation
				cy.get('input[name="region"]').type('A').blur()
				cy.contains('must be between 2 and 32 characters').should('be.visible')

				cy.get('input[name="region"]').clear().type('Invalid123@').blur()
				cy.contains('must contain only latin characters').should('be.visible')

				cy.get('input[name="region"]').clear().type('Community of Madrid')

				// Address Line 1 field validation
				cy.get('input[name="addressLine1"]').clear().blur()
				cy.contains('is required').should('be.visible')

				cy.get('input[name="addressLine1"]').type('A').blur()
				cy.contains('must be between 2 and 80 characters').should('be.visible')

				cy.get('input[name="addressLine1"]').clear().type('Invalid@#%').blur()
				cy.contains('must contain only latin characters').should('be.visible')

				cy.get('input[name="addressLine1"]').clear().type('Calle falsa 123').blur()

				// Address Line 2 field validation
				cy.get('input[name="addressLine2"]').type('A').blur()
				cy.contains('must be between 2 and 80 characters').should('be.visible')

				cy.get('input[name="addressLine2"]').clear().type('Invalid@#%').blur()
				cy.contains('must contain only latin characters').should('be.visible')

				cy.get('input[name="addressLine2"]').clear().type('Apartment 4B').blur()

				// Postal Code field validation
				cy.get('input[name="postalCode"]').clear().blur()
				cy.contains('is required').should('be.visible')

				cy.get('input[name="postalCode"]').type('A').blur()
				cy.contains('must be between 2 and 10 characters').should('be.visible')

				cy.get('input[name="postalCode"]').clear().type('Invalid@#%').blur()
				cy.contains('must contain only latin characters').should('be.visible')

				cy.get('input[name="postalCode"]').clear().type('28039').blur()

				cy.get('.primary-button').should('be.disabled')

				cy.get('.dropdown-menu__title').click()
				cy.get('input[type="search"]').type('spain')
				cy.get('.dropdown-menu__content > .h7').click()

				// Ensure the "Next" button is enabled when all fields are correct
				cy.get('.primary-button').should('be.enabled')
			})

			it('should write a wrong OTP', () => {
				interceptSendOtp()
				interceptCheckOtpFailure()

				fillBasicInfoForm()
				cy.get('.primary-button').click()

				fillAddressForm()
				cy.get('.primary-button').click()

				fillOTPCodeForm()

				cy.wait('@checkOtpFailure').then(() => {
					cy.get('.error-modal').should('be.visible')
				})
			})

			it('should fill OTP', () => {
				interceptSendOtp()
				interceptCheckOtpSuccess()

				fillBasicInfoForm()
				cy.get('.primary-button').click()

				fillAddressForm()
				cy.get('.primary-button').click()

				fillOTPCodeForm()

				cy.wait('@checkOtpSuccess').then(() => {
					cy.get('#passwordForm').should('be.visible')
				})
			})

			it('should fill OTP by pasting', () => {
				interceptSendOtp()
				interceptCheckOtpSuccess()

				fillBasicInfoForm()
				cy.get('.primary-button').click()

				fillAddressForm()
				cy.get('.primary-button').click()

				paste({ destinationSelector: '.code-input__input.0', pastePayload: '123456' })

				cy.wait('@checkOtpSuccess').then(() => {
					cy.get('#passwordForm').should('be.visible')
				})
			})

			it('should check form validations', () => {
				interceptSendOtp()
				interceptCheckOtpSuccess()

				fillBasicInfoForm()
				cy.get('.primary-button').click()

				fillAddressForm()
				cy.get('.primary-button').click()

				fillOTPCodeForm()

				// Test validation for Password field
				cy.get('input[name="password"]').clear().blur()
				cy.contains('is required').should('be.visible') // Validation for required

				cy.get('input[name="password"]').type('short').blur()
				cy.contains('must be greater than or equal to 12 characters').should('be.visible') // Validation for length

				cy.get('input[name="password"]').clear().type('InvalidPassdfkldjfdskfljdsfdkls').blur()
				cy.contains('Invalid password').should('be.visible') // Custom password validator

				cy.get('input[name="password"]').clear().type('ValidPassword-1cxvcdvcdvfdv').blur()
				cy.contains('Invalid password').should('not.exist') // Valid password

				// Test validation for Confirm Password field
				cy.get('input[name="password_confirm"]').clear().blur()
				cy.contains('is required').should('be.visible') // Validation for required

				cy.get('input[name="password_confirm"]').type('DifferentPassword1').blur()
				cy.contains('does not match').should('be.visible') // Validation for matching passwords

				cy.get('input[name="password_confirm"]').clear().type('ValidPassword-1cxvcdvcdvfdv').blur()
				cy.contains('does not match').should('not.exist') // Matching passwords

				// Test show/hide password functionality
				cy.get('.icon-eye').click() // Click the show password button
				cy.get('input[name="password"]').should('have.attr', 'type', 'text') // Verify password is shown

				cy.get('.icon-eye-crossed').click() // Click the hide password button
				cy.get('input[name="password"]').should('have.attr', 'type', 'password') // Verify password is hidden

				// Final form submission
				cy.get('.primary-button').should('be.enabled') // Ensure the "Next" button is enabled when fields are valid
				cy.get('.primary-button').click() // Submit the form
			})

			it('should fill password form', () => {
				interceptSendOtp()
				interceptCheckOtpSuccess()

				fillBasicInfoForm()
				cy.get('.primary-button').click()

				fillAddressForm()
				cy.get('.primary-button').click()

				fillOTPCodeForm()

				fillPasswordForm()
				cy.get('.primary-button').click()
			})

			it('should review and aggree terms and conditions and privacy policy', () => {
				interceptSendOtp()
				interceptCheckOtpSuccess()
				interceptSignUpSuccess()
				interceptLogInSuccess()
				interceptGetUserSuccess()

				fillBasicInfoForm()
				cy.get('.primary-button').click()

				fillAddressForm()
				cy.get('.primary-button').click()

				fillOTPCodeForm()

				fillPasswordForm()
				cy.get('.primary-button').click()

				fillPrivacyPolicyForm()
				cy.get('.sign-up__next').click()
				cy.wait('@users').then(() => {
					cy.location('pathname').should('include', 'pin')
				})
			})

			it('should create a pincode', () => {
				interceptSendOtp()
				interceptCheckOtpSuccess()
				interceptSignUpSuccess()
				interceptLogInSuccess()
				interceptGetUserSuccess()
				interceptChangePinSuccess()

				fillBasicInfoForm()
				cy.get('.primary-button').click()

				fillAddressForm()
				cy.get('.primary-button').click()

				fillOTPCodeForm()

				fillPasswordForm()
				cy.get('.primary-button').click()

				fillPrivacyPolicyForm()
				cy.get('.sign-up__next').click()
				cy.wait('@users').then(() => {
					cy.location('pathname').should('include', 'pin')
				})

				cy.contains('1').click()
				cy.contains('1').click()
				cy.contains('1').click()
				cy.contains('1').click()
				cy.contains('1').click()
				cy.contains('1').click()

				cy.contains('Repeat').should('be.visible')

				cy.contains('1').click()
				cy.contains('1').click()
				cy.contains('1').click()
				cy.contains('1').click()
				cy.contains('1').click()
				cy.contains('2').click()

				cy.contains('Create').should('be.visible')

				cy.contains('1').click()
				cy.contains('1').click()
				cy.contains('1').click()
				cy.contains('1').click()
				cy.contains('1').click()
				cy.contains('1').click()

				cy.contains('Repeat').should('be.visible')

				cy.contains('1').click()
				cy.contains('1').click()
				cy.contains('1').click()
				cy.contains('1').click()
				cy.contains('1').click()
				cy.contains('1').click()

				cy.wait('@changePinSuccess').then(() => {
					cy.location('pathname').should('include', 'home/init')
				})
			})
		})
	})
})
