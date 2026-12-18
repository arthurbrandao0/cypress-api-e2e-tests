class LoginPage {
  visit() {
    cy.visit('/login');
  }

  login(email, password) {
    cy.get('[data-testid="email"]').type(email);
    cy.get('[data-testid="senha"]').type(password, { parseSpecialCharSequences: false });
    cy.get('[data-testid="entrar"]').click();
  }

  errorMessage() {
    return cy.contains('Email e/ou senha inválidos');
  }
}

export default new LoginPage();
