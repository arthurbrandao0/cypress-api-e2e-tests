class ShoppingListPage {
  productNames() {
    return cy.get('[data-testid="shopping-cart-product-name"]');
  }

  productQuantity() {
    return cy.get('[data-testid="shopping-cart-product-quantity"]');
  }

  increaseQuantity() {
    cy.get('[data-testid="product-increase-quantity"]').first().click();
  }
}

export default new ShoppingListPage();
