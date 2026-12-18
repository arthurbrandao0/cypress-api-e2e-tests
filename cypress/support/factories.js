// Builds unique test data, so every test creates what it needs.

const uniqueId = () => `${Date.now()}${Math.floor(Math.random() * 1000)}`;

export function newUser({ admin = false, password = 'Test@1234' } = {}) {
  return {
    nome: 'QA Tester',
    email: `qa.${uniqueId()}@example.com`,
    password,
    administrador: admin ? 'true' : 'false',
  };
}

export function newProduct() {
  return {
    nome: `QA Product ${uniqueId()}`,
    preco: 150,
    descricao: 'Product created by automated tests',
    quantidade: 10,
  };
}
