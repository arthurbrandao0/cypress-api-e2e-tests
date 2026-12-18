import { API_URL } from '../../support/api';
import { newUser } from '../../support/factories';

const usersUrl = `${API_URL}/usuarios`;

describe('API - Users', () => {
  it('creates a regular user', () => {
    cy.request('POST', usersUrl, newUser()).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body.message).to.eq('Cadastro realizado com sucesso');
      expect(response.body._id).to.be.a('string');
    });
  });

  it('gets a user by id', () => {
    const user = newUser({ admin: true });

    cy.apiCreateUser(user).then(({ id }) => {
      cy.request(`${usersUrl}/${id}`).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.email).to.eq(user.email);
        expect(response.body.administrador).to.eq('true');
      });
    });
  });

  it('does not allow two users with the same email', () => {
    const user = newUser();

    cy.apiCreateUser(user);
    cy.request({ method: 'POST', url: usersUrl, body: user, failOnStatusCode: false }).then(
      (response) => {
        expect(response.status).to.eq(400);
        expect(response.body.message).to.eq('Este email já está sendo usado');
      },
    );
  });

  it('deletes a user', () => {
    cy.apiCreateUser(newUser()).then(({ id }) => {
      cy.request('DELETE', `${usersUrl}/${id}`).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.message).to.eq('Registro excluído com sucesso');
      });

      cy.request({ url: `${usersUrl}/${id}`, failOnStatusCode: false })
        .its('status')
        .should('eq', 400);
    });
  });
});
