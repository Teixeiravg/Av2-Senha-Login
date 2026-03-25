// Camada responsável pelo acesso ao banco (queries)

const db = require("../config/db");

// Inserir novo usuário
async function criarUsuario(login, senha) {
    const sql = "INSERT INTO desenvolvedor (login, senha) VALUES (?, ?)";
    await db.query(sql, [login, senha]);
}

// Buscar usuário pelo login
async function buscarPorLogin(login) {
    const sql = "SELECT * FROM desenvolvedor WHERE login = ?";
    const [rows] = await db.query(sql, [login]);

    return rows[0]; // retorna o primeiro resultado
}

module.exports = {
    criarUsuario,
    buscarPorLogin
};