import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Para redirecionar o usuário
import "./Login.css";

function LoginPage() {
  // 1. Gerencia o estado dos inputs, erros e carregamento
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Hook para navegar para outras rotas
  const navigate = useNavigate();

  // 2. Função chamada ao enviar o formulário
  const handleSubmit = async (event) => {
    event.preventDefault(); // Previne o recarregamento padrão da página
    setIsLoading(true); // Inicia o feedback de carregamento
    setError(null); // Limpa erros anteriores

    try {
      // 3. Faz a requisição para a API
      const response = await fetch("http://localhost:3000/api/auth/login", {
        // Atenção na porta: 3000
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: email, password: password }), // Envia os dados do estado
      });

      const data = await response.json();

      if (!response.ok) {
        // Se a resposta não for OK (ex: erro 401, 404), lança um erro
        throw new Error(data.message || "Falha no login");
      }

      // 4. Lógica de sucesso
      // Supondo que a API retorna um token e dados do usuário
      localStorage.setItem("user", JSON.stringify(data.user)); // Salva o usuário no localStorage
      localStorage.setItem("token", data.token); // Salva o token

      // Redireciona para a página inicial
      navigate("/");
    } catch (err) {
      // 5. Lógica de erro
      setError(err.message);
    } finally {
      setIsLoading(false); // Finaliza o feedback de carregamento
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-left">
          <h1 className="logo-text">NH</h1>
          <p className="logo-subtext">NEWS HORIZON</p>
        </div>
        <div className="login-right">
          <h2 className="login-title">Login</h2>
          {/* Conecta a função handleSubmit ao evento onSubmit do formulário */}
          <form className="login-form" onSubmit={handleSubmit}>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={email} // Conecta o valor do input ao estado
              onChange={(e) => setEmail(e.target.value)} // Atualiza o estado ao digitar
              required
            />

            <label htmlFor="password">Senha</label>
            <input
              type="password"
              id="password"
              name="password"
              value={password} // Conecta o valor do input ao estado
              onChange={(e) => setPassword(e.target.value)} // Atualiza o estado ao digitar
              required
            />

            {/* Exibe a mensagem de erro, se houver */}
            {error && <p className="login-error">{error}</p>}

            <button type="submit" className="login-button" disabled={isLoading}>
              {isLoading ? "Entrando..." : "Entrar"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
