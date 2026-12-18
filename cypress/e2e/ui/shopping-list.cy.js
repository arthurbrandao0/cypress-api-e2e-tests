import HomePage from '../../pages/HomePage';
import LoginPage from '../../pages/LoginPage';
import ShoppingListPage from '../../pages/ShoppingListPage';
import { newProduct, newUser } from '../../support/factories';

describe('UI - Shopping list', () => {
  const product = newProduct();
  let adminToken;

  // Prepare data through the API: an admin creates the product the test will buy.
  before(() => {
    const admin = newUser({ admin: true });
    cy.apiCreateUser(admin);
    cy.apiLogin(admin.email, admin.password).then((token) => {
      adminToken = token;
      cy.apiCreateProduct(token, product).then(({ id }) => {
        product.id = id;
      });
    });
  });

  after(() => {
    cy.apiDeleteProduct(adminToken, product.id);
  });

  it('searches a product and adds it to the shopping list', () => {
    const user = newUser();
    cy.apiCreateUser(user);

    LoginPage.visit();
    LoginPage.login(user.email, user.password);

    HomePage.searchProduct(product.nome);
    HomePage.addFirstProductToList();

    cy.url().should('include', '/minhaListaDeProdutos');
    ShoppingListPage.productNames().should('have.length', 1).and('contain', product.nome);
    ShoppingListPage.productQuantity().should('contain', 'Total: 1');

    ShoppingListPage.increaseQuantity();
    ShoppingListPage.productQuantity().should('contain', 'Total: 2');
  });
});
