describe('Cart Functionality', () => {

  it('Should add product to cart', () => {
    cy.visit('/')
    cy.get('.product-thumb').first().contains('Add to Cart').click()
    cy.contains('Success').should('be.visible')
  })

  it('Should update product quantity in cart', () => {
    cy.visit('/index.php?route=checkout/cart')
    cy.get('input[name*="quantity"]').clear().type('2')
    cy.contains('Update').click()
  })

})