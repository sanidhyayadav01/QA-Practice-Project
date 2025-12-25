describe('Checkout Flow', () => {

  it('Should redirect user to login when clicking checkout', () => {
    cy.visit('/index.php?route=checkout/cart')
    cy.contains('Checkout').click()

    // Expected behavior
    cy.url().should('include', 'login')
  })

  it('Bug: Checkout button does nothing', () => {
    cy.visit('/index.php?route=checkout/cart')
    cy.contains('Checkout').click()

    // Known issue documented in bug report
    cy.url().should('not.include', 'checkout')
  })

})