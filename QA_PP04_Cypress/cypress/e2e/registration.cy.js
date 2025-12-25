describe('User Registration', () => {

  it('Should allow user to register with valid details', () => {
    cy.visit('/')
    cy.contains('Register').click()

    cy.get('#input-firstname').type('Test')
    cy.get('#input-lastname').type('User')
    cy.get('#input-email').type(`test${Date.now()}@mail.com`)
    cy.get('#input-password').type('Test@123')
    cy.get('input[type="submit"]').click()

    cy.contains('Your Account Has Been Created').should('be.visible')
  })

  it('Should not allow registration with existing email', () => {
    cy.visit('/')
    cy.contains('Register').click()

    cy.get('#input-email').type('user@gmail.com')
    cy.get('input[type="submit"]').click()

    cy.contains('Warning').should('be.visible')
  })

})