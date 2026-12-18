import SignupPage from '../../pages/SignupPage';
import { newUser } from '../../support/factories';

describe('UI - Sign up', () => {
  beforeEach(() => {
    SignupPage.visit();
  });

  it('signs up a new user and opens the store', () => {
    SignupPage.signup(newUser());

    cy.contains('Cadastro realizado com sucesso').should('be.visible');
    cy.url().should('include', '/home');
  });

  it('shows an error when the email is already registered', () => {
    const user = newUser();
    cy.apiCreateUser(user);

    SignupPage.signup(user);

    cy.contains('Este email já está sendo usado').should('be.visible');
    cy.url().should('include', '/cadastrarusuarios');
  });
});
