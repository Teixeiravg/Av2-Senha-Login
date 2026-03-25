// Tela de login

import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {

    // estados para armazenar os dados digitados
    const [login, setLogin] = useState("");
    const [senha, setSenha] = useState("");

    const navigate = useNavigate();

    // função chamada ao clicar no botão
    async function handleLogin() {
        try {
            await api.post("/login", { login, senha });

            // redireciona para página admin
            navigate("/admin");

        } catch (erro) {
            alert("Erro no login");
            console.log(erro);
        }
    }

    return (
        <div className="container">
            <div className="box">
                <h1>Login</h1>
    
                <input 
                    placeholder="Login" 
                    onChange={e => setLogin(e.target.value)} 
                />
    
                <input 
                    type="password"
                    placeholder="Senha" 
                    onChange={e => setSenha(e.target.value)} 
                />
    
                <button onClick={handleLogin}>
                    Entrar
                </button>
    
                <p onClick={() => navigate("/register")}>
                    Ir para cadastro
                </p>
            </div>
        </div>
    );
}

export default Login;