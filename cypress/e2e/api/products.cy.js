import { API_URL } from '../../support/api';
import { newProduct, newUser } from '../../support/factories';

const productsUrl = `${API_URL}/produtos`;

describe('API - Products', () => {
  let adminToken;
  let userToken;

  before(() => {
    const admin = newUser({ admin: true });
    const user = newUser();

    cy.apiCreateUser(admin);
    cy.apiLogin(admin.email, admin.password).then((token) => {
      adminToken = token;
    });

    cy.apiCreateUser(user);
    cy.apiLogin(user.email, user.password).then((token) => {
      userToken = token;
    });
  });

  it('admin creates a product', () => {
    cy.request({
      method: 'POST',
      url: productsUrl,
      headers: { Authorization: adminToken },
      body: newProduct(),
    }).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body.message).to.eq('Cadastro realizado com sucesso');
      cy.apiDeleteProduct(adminToken, response.body._id);
    });
  });

  it('returns 401 without a token', () => {
    cy.request({
      method: 'POST',
      url: productsUrl,
      body: newProduct(),
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(401);
    });
  });

  it('returns 403 when a regular user tries to create a product', () => {
    cy.request({
      method: 'POST',
      url: productsUrl,
      headers: { Authorization: userToken },
      body: newProduct(),
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(403);
      expect(response.body.message).to.eq('Rota exclusiva para administradores');
    });
  });
});
