const express = require("express");
const router = express.Router();

const service = require("../service/authService");

// Rota de registro
router.post("/register", async (req, res) => {
    try {
        const { login, senha } = req.body;

        await service.registrar(login, senha);

        res.json({ mensagem: "Desenvolvedor cadastrado com sucesso" });

    } catch (erro) {
        console.log(erro);
        res.status(400).json({ erro: erro.message || "Erro no servidor" });
    }
});

// Rota de login
router.post("/login", async (req, res) => {
    try {
        const { login, senha } = req.body;

        const usuario = await service.login(login, senha);

        res.json({ mensagem: "Login realizado", usuario });

    } catch (erro) {
        console.log(erro);
        res.status(400).json({ erro: erro.message || "Erro no servidor" });
    }
});

module.exports = router;