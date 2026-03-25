// Responsável pelas rotas do sistema

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Admin from "./pages/Admin";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* rota de login */}
                <Route path="/" element={<Login />} />

                {/* rota de cadastro */}
                <Route path="/register" element={<Register />} />

                {/* rota admin */}
                <Route path="/admin" element={<Admin />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;