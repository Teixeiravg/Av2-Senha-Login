// Tela de cadastro

import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Register() {

    const [login, setLogin] = useState("");
    const [senha, setSenha] = useState("");

    const navigate = useNavigate();

    async function handleRegister() {
        try {
            await api.post("/register", { login, senha });

            alert("Usuário cadastrado com sucesso");

            // volta para login
            navigate("/");

        } catch (erro) {
            alert("Erro ao cadastrar");
            console.log(erro);
        }
    }

    return (
        <div className="container">
            <div className="box">
                <h1>Cadastro</h1>
    
                <input 
                    placeholder="Login" 
                    onChange={e => setLogin(e.target.value)} 
                />
    
                <input 
                    type="password"
                    placeholder="Senha" 
                    onChange={e => setSenha(e.target.value)} 
                />
    
                <button onClick={handleRegister}>
                    Cadastrar
                </button>
    
                <p onClick={() => navigate("/")}>
                    Voltar para login
                </p>
            </div>
        </div>
    );
}

export default Register;