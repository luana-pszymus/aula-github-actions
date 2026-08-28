const test = require("node:test");
const assert = require("node:assert");

const { validarPessoaFisica } = require("./pessoaFisica");

// Teste 1
test("Formulário vazio retorna todos os erros", () => {
  const dados = {
    nome: "",
    cpf: "",
    email: "",
    data_nascimento: "",
    possui_cnh: false,
  };

  const resultado = validarPessoaFisica(dados);

  assert.deepStrictEqual(resultado, {
    nome: "obrigatorio",
    cpf: "obrigatorio",
    email: "obrigatorio",
    data_nascimento: "obrigatorio",
  });
});

// Teste 2
test("CPF 111.111.111-11 é inválido", () => {
  const dados = {
    nome: "João",
    cpf: "111.111.111-11",
    email: "joao@email.com",
    data_nascimento: "1998-03-14",
    possui_cnh: false,
  };

  const resultado = validarPessoaFisica(dados);

  assert.strictEqual(resultado.cpf, "invalido");
});

// Teste 3
test("Data de nascimento não pode estar no futuro", () => {
  const dados = {
    nome: "João",
    cpf: "529.982.247-25",
    email: "joao@email.com",
    data_nascimento: "2030-01-01",
    possui_cnh: false,
  };

  const resultado = validarPessoaFisica(dados);

  assert.strictEqual(resultado.data_nascimento, "nao pode estar no futuro");
});

// Teste 4
test("Menor de 18 anos não pode possuir CNH", () => {
  const dados = {
    nome: "João",
    cpf: "529.982.247-25",
    email: "joao@email.com",
    data_nascimento: "2010-01-01",
    possui_cnh: true,
  };

  const resultado = validarPessoaFisica(dados);

  assert.strictEqual(resultado.possui_cnh, "so a partir de 18 anos");
});

// Teste 5
test("Cadastro válido", () => {
  const dados = {
    nome: "Ana Maria Souza",
    cpf: "529.982.247-25",
    email: "ana@email.com",
    data_nascimento: "1998-03-14",
    possui_cnh: false,
  };

  const resultado = validarPessoaFisica(dados);

  assert.deepStrictEqual(resultado, {});
});
