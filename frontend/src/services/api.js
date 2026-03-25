// Responsável por fazer requisições para o backend

import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000" // endereço do backend
});

export default api;