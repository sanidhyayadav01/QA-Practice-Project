describe('Search Functionality', () => {

  it('Should return results for valid product search', () => {
    cy.visit('/')
    cy.get('input[name="search"]').type('Phone{enter}')
    cy.get('.product-thumb').should('exist')
  })

  it('Should show no results for invalid search', () => {
    cy.visit('/')
    cy.get('input[name="search"]').type('xyz123{enter}')
    cy.contains('No products').should('be.visible')
  })

})