// Camada de regra de negócio

const bcrypt = require("bcrypt");
const repo = require("../repository/authRepository");

// Registro de usuário
async function registrar(login, senha) {

    // criptografa a senha
    const senhaCriptografada = await bcrypt.hash(senha, 10);

    // salva no banco
    await repo.criarUsuario(login, senhaCriptografada);
}

// Login
async function login(login, senha) {

    // busca usuário no banco
    const usuario = await repo.buscarPorLogin(login);

    if (!usuario) {
        throw new Error("Usuário não encontrado");
    }

    // compara senha digitada com a criptografada
    const senhaValida = await bcrypt.compare(senha, usuario.senha);

    if (!senhaValida) {
        throw new Error("Senha inválida");
    }

    return usuario;
}

module.exports = {
    registrar,
    login
};