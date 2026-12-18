import { API_URL } from '../../support/api';
import { newUser } from '../../support/factories';

describe('API - Login', () => {
  let user;

  before(() => {
    cy.apiCreateUser(newUser()).then((created) => {
      user = created;
    });
  });

  it('returns a Bearer token for valid credentials', () => {
    cy.request('POST', `${API_URL}/login`, {
      email: user.email,
      password: user.password,
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.message).to.eq('Login realizado com sucesso');
      expect(response.body.authorization).to.match(/^Bearer /);
    });
  });

  it('returns 401 for a wrong password', () => {
    cy.request({
      method: 'POST',
      url: `${API_URL}/login`,
      body: { email: user.email, password: 'wrong-password' },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(401);
      expect(response.body.message).to.eq('Email e/ou senha inválidos');
    });
  });

  it('returns 400 when the email is missing', () => {
    cy.request({
      method: 'POST',
      url: `${API_URL}/login`,
      body: { password: user.password },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(400);
      expect(response.body.email).to.eq('email é obrigatório');
    });
  });
});
