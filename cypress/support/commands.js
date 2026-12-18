// API shortcuts used by the tests to prepare data quickly.

const apiUrl = () => Cypress.env('apiUrl');

// Creates a user and returns the user data with its id.
Cypress.Commands.add('apiCreateUser', (user) => {
  return cy.request('POST', `${apiUrl()}/usuarios`, user).then((response) => {
    expect(response.status).to.eq(201);
    return { ...user, id: response.body._id };
  });
});

// Logs in through the API and returns the "Bearer ..." token.
Cypress.Commands.add('apiLogin', (email, password) => {
  return cy.request('POST', `${apiUrl()}/login`, { email, password }).then((response) => {
    expect(response.status).to.eq(200);
    return response.body.authorization;
  });
});

// Creates a product with an admin token and returns the product data with its id.
Cypress.Commands.add('apiCreateProduct', (token, product) => {
  return cy
    .request({
      method: 'POST',
      url: `${apiUrl()}/produtos`,
      headers: { Authorization: token },
      body: product,
    })
    .then((response) => {
      expect(response.status).to.eq(201);
      return { ...product, id: response.body._id };
    });
});

Cypress.Commands.add('apiDeleteProduct', (token, productId) => {
  cy.request({
    method: 'DELETE',
    url: `${apiUrl()}/produtos/${productId}`,
    headers: { Authorization: token },
  });
});
