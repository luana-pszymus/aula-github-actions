function validarCPF(cpf) {
  cpf = cpf.replace(/\D/g, "");

  if (cpf.length !== 11) {
    return false;
  }

  // Não permite CPF com todos os números iguais
  if (/^(\d)\1{10}$/.test(cpf)) {
    return false;
  }

  // Primeiro dígito verificador
  let soma = 0;

  for (let i = 0; i < 9; i++) {
    soma += Number(cpf[i]) * (10 - i);
  }

  let resto = soma % 11;
  let digito1 = resto < 2 ? 0 : 11 - resto;

  if (digito1 !== Number(cpf[9])) {
    return false;
  }

  // Segundo dígito verificador
  soma = 0;

  for (let i = 0; i < 10; i++) {
    soma += Number(cpf[i]) * (11 - i);
  }

  resto = soma % 11;
  let digito2 = resto < 2 ? 0 : 11 - resto;

  return digito2 === Number(cpf[10]);
}

function validarEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return regex.test(email);
}

function calcularIdade(dataNascimento) {
  const nascimento = new Date(dataNascimento + "T00:00:00");
  const hoje = new Date();

  let idade = hoje.getFullYear() - nascimento.getFullYear();

  const mes = hoje.getMonth() - nascimento.getMonth();

  if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
    idade--;
  }

  return idade;
}

function validarPessoaFisica(dados) {
  const erros = {};

  // Nome
  if (!dados.nome || dados.nome.trim() === "") {
    erros.nome = "obrigatorio";
  }

  // CPF
  if (!dados.cpf || dados.cpf.trim() === "") {
    erros.cpf = "obrigatorio";
  } else if (!validarCPF(dados.cpf)) {
    erros.cpf = "invalido";
  }

  // E-mail
  if (!dados.email || dados.email.trim() === "") {
    erros.email = "obrigatorio";
  } else if (!validarEmail(dados.email)) {
    erros.email = "invalido";
  }

  // Data de nascimento
  if (!dados.data_nascimento) {
    erros.data_nascimento = "obrigatorio";
  } else {
    const dataNascimento = new Date(dados.data_nascimento + "T00:00:00");

    const hoje = new Date();

    hoje.setHours(0, 0, 0, 0);

    if (dataNascimento > hoje) {
      erros.data_nascimento = "nao pode estar no futuro";
    }
  }

  // CNH
  if (dados.possui_cnh === true && dados.data_nascimento) {
    const idade = calcularIdade(dados.data_nascimento);

    if (idade < 18) {
      erros.possui_cnh = "so a partir de 18 anos";
    }
  }

  return erros;
}

// Exportação para os testes
if (typeof module !== "undefined") {
  module.exports = {
    validarPessoaFisica,
    validarCPF,
    validarEmail,
    calcularIdade,
  };
}
