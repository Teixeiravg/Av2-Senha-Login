// Servidor principal

require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// rotas
const authRoutes = require("./controller/authController");
app.use(authRoutes);

// iniciar servidor
const PORT = 3000
app.listen(PORT, () => {
    console.log("Servidor rodando na porta " +PORT);
});