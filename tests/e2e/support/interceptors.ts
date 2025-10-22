/// <reference types="cypress" />

import { userMock, userMockWaitingListJoined, userWithStrigaAccountMock } from '../../../src/assets/mocks/user.mock'
import { strigaUserMock } from '../../../src/assets/mocks/strigaUser.mock'

export const API_BASE_URL = Cypress.env('API_BASE_URL')

export function interceptFixerFailure() {
	cy.intercept(`${API_BASE_URL}/fixer/*`, { statusCode: 401, body: { error: 'Unauthorized' } }).as('fixerError')
}

export function interceptFixerSuccess() {
	cy.intercept(
		{
			method: 'GET',
			url: API_BASE_URL + '/fixer/*',
		},
		[]
	).as('fixerSuccess')
}

export function interceptCheckAccessFailure() {
	cy.intercept(`${API_BASE_URL}/striga/access/check-access`, {
		statusCode: 401,
		body: { error: 'Unauthorized' },
	}).as('checkAccess')
}

export function interceptCheckAccessSuccess() {
	cy.intercept(`${API_BASE_URL}/striga/access/check-access`, {
		statusCode: 200,
		body: { hasAccess: true },
	}).as('checkAccessSuccess')
}

export function interceptGetUserSuccess() {
	cy.intercept(
		{
			method: 'GET',
			url: API_BASE_URL + '/users/*',
		},
		userMock
	).as('users')
}

export function interceptGetUserSuccessWaitingListPassed() {
	cy.intercept(
		{
			method: 'GET',
			url: API_BASE_URL + '/users/*',
		},
		userMockWaitingListJoined
	).as('users')
}

export function interceptGetUserSuccessWithStrigaAccount() {
	cy.intercept(
		{
			method: 'GET',
			url: API_BASE_URL + '/users/*',
		},
		userWithStrigaAccountMock
	).as('users')
}

export function interceptLoginSuccess() {
	cy.intercept(`${API_BASE_URL}/auth/login`, {
		statusCode: 201,
		body: { accessToken: 'test', refreshToken: 'test' },
	}).as('loginSuccess')
}

export function interceptRefreshSuccess() {
	cy.intercept(`${API_BASE_URL}/auth/refresh`, {
		statusCode: 201,
		body: { accessToken: 'test', refreshToken: 'test' },
	}).as('refreshSuccess')
}

export function interceptLoginUserNotFound() {
	cy.intercept(`${API_BASE_URL}/auth/login`, {
		statusCode: 404,
		body: { message: 'USER_NOT_EXIST', error: 'Not Found', statusCode: 404 },
	}).as('loginUserNotFound')
}

export function interceptHasPinSuccess(hasPin = false) {
	cy.intercept(`${API_BASE_URL}/users/pin`, {
		statusCode: 200,
		body: { has: hasPin },
	}).as('hasPin')
}

export function interceptStrigaOnboardSuccess(step = 'FINISHED') {
	cy.intercept(`${API_BASE_URL}/striga/onboard`, {
		statusCode: 200,
		body: { currentStep: step },
	}).as('strigaOnboard')
}

export function interceptStrigaOnboardFailure() {
	cy.intercept(`${API_BASE_URL}/striga/onboard`, {
		statusCode: 500,
		body: { error: 'Internal Server Error' },
	}).as('strigaOnboardError')
}

export function interceptKycStatusSuccess(status = true) {
	cy.intercept(`${API_BASE_URL}/zypto/kyc/status`, {
		statusCode: 200,
		body: { kycStatus: status, message: 'KYC status' },
	}).as('kycStatus')
}

export function interceptKycStatusFailure() {
	cy.intercept(`${API_BASE_URL}/zypto/kyc/status`, {
		statusCode: 500,
		body: { error: 'Internal Server Error' },
	}).as('kycStatusError')
}

export function interceptZyptoOrdersSuccess(paid = true) {
	cy.intercept(`${API_BASE_URL}/zypto/orders`, {
		statusCode: 200,
		body: {
			items: [
				{
					orderId: 'order-id-1',
					paid: paid,
				},
			],
		},
	}).as('zyptoOrders')
}

export function interceptZyptoOrdersFailure() {
	cy.intercept(`${API_BASE_URL}/zypto/orders`, {
		statusCode: 500,
		body: { error: 'Internal Server Error' },
	}).as('zyptoOrdersError')
}

export function interceptZyptoOrderCheckSuccess(paid = true) {
	cy.intercept(`${API_BASE_URL}/zypto/orders/*/check`, {
		statusCode: 200,
		body: { paid: paid },
	}).as('zyptoOrderCheck')
}

export function interceptZyptoOrderCheckFailure() {
	cy.intercept(`${API_BASE_URL}/zypto/orders/*/check`, {
		statusCode: 500,
		body: { error: 'Internal Server Error' },
	}).as('zyptoOrderCheckError')
}

export function interceptStrigaAuthUserSuccess() {
	cy.intercept(
		{
			method: 'GET',
			url: `${API_BASE_URL}/striga/auth/user`,
		},
		strigaUserMock
	).as('strigaAuthUserSuccess')
}
