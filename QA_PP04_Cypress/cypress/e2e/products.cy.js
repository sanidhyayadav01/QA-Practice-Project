describe('Product Listing & Details', () => {

  it('Should display products on homepage', () => {
    cy.visit('/')
    cy.get('.product-thumb').should('have.length.greaterThan', 0)
  })

  it('Should open product detail page', () => {
    cy.visit('/')
    cy.get('.product-thumb').first().click()
    cy.get('#product-product').should('be.visible')
  })

})