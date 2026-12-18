import LoginPage from '../../pages/LoginPage';
import { newUser } from '../../support/factories';

describe('UI - Login', () => {
  beforeEach(() => {
    LoginPage.visit();
  });

  it('logs in a regular user and opens the store', () => {
    const user = newUser();
    cy.apiCreateUser(user);

    LoginPage.login(user.email, user.password);

    cy.url().should('include', '/home');
    cy.contains('Serverest Store').should('be.visible');
  });

  it('logs in an admin and opens the admin area', () => {
    const admin = newUser({ admin: true });
    cy.apiCreateUser(admin);

    LoginPage.login(admin.email, admin.password);

    cy.url().should('include', '/admin/home');
    cy.contains(`Bem Vindo ${admin.nome}`).should('be.visible');
  });

  it('accepts a long password with special characters', () => {
    const user = newUser({ password: 'P@ss w0rd!#$%&*()_+-=[]{};:\'",.<>/?\\|`~^ 1234567890' });
    cy.apiCreateUser(user);

    LoginPage.login(user.email, user.password);

    cy.url().should('include', '/home');
  });

  it('shows an error for invalid credentials', () => {
    LoginPage.login('not.registered@example.com', 'wrong-password');

    LoginPage.errorMessage().should('be.visible');
    cy.url().should('include', '/login');
  });
});
