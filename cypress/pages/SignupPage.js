class SignupPage {
  visit() {
    cy.visit('/cadastrarusuarios');
  }

  signup(user) {
    cy.get('[data-testid="nome"]').type(user.nome);
    cy.get('[data-testid="email"]').type(user.email);
    cy.get('[data-testid="password"]').type(user.password);
    if (user.administrador === 'true') {
      cy.get('[data-testid="checkbox"]').check();
    }
    cy.get('[data-testid="cadastrar"]').click();
  }
}

export default new SignupPage();
