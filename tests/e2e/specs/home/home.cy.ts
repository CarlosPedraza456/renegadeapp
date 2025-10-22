/// <reference types="cypress" />

import {
  interceptCheckAccessSuccess,
  interceptFixerSuccess,
  interceptGetUserSuccessWithStrigaAccount,
  interceptRefreshSuccess,
  interceptStrigaAuthUserSuccess,
} from '../../support/interceptors'

describe('Home Page', () => {
  beforeEach(() => {
    // Set up localStorage with tokens for authentication
    localStorage.setItem('token', 'test-token')
    localStorage.setItem('refresh-token', 'test-refresh-token')
    sessionStorage.setItem('hasEnteredPinCode', 'true')

    interceptRefreshSuccess()
    interceptGetUserSuccessWithStrigaAccount()
    interceptFixerSuccess()
    interceptStrigaAuthUserSuccess()
    interceptCheckAccessSuccess()

    // Visit the home page
    cy.visit('/tabs/home')
  })

  it('should display the home page structure', () => {
    // Verify that the home page structure exists
    cy.get('.home').should('exist')
  })
})
