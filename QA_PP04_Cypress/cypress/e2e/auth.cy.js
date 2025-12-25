/// <reference types = "cypress"/>

describe('Authentication', () => {

  it('Should login with valid credentials', () => {
    cy.visit('/')
    cy.contains('Login').click()

    cy.get('#input-email').type('user@gmail.com')
    cy.get('#input-password').type('pass123')
    cy.get('input[type="submit"]').click()

    cy.contains('My Account').should('be.visible')
  })

  it('Should not login with invalid credentials', () => {
    cy.visit('/')
    cy.contains('Login').click()

    cy.get('#input-email').type('wrong@mail.com')
    cy.get('#input-password').type('wrongpass')
    cy.get('input[type="submit"]').click()

    cy.contains('Warning').should('be.visible')
  })

})