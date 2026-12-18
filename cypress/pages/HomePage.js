class HomePage {
  searchProduct(name) {
    cy.get('[data-testid="pesquisar"]').type(name);
    cy.get('[data-testid="botaoPesquisar"]').click();
  }

  addFirstProductToList() {
    cy.get('[data-testid="adicionarNaLista"]').first().click();
  }

  logout() {
    cy.get('[data-testid="logout"]').click();
  }
}

export default new HomePage();
