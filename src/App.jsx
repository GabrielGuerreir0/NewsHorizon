import React, { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import NavBar from "./components/NavBar/NavBar";
import HomeAll from "./pages/HomeAll/HomeAll";
import LoginPage from "./pages/Login/Login";
import SearchResultsPage from "./pages/SearchResultsPage/SearchResultsPage";

function App() {
  const [user, setUser] = useState(null);
  const location = useLocation();

  // A lógica para carregar o usuário agora depende da 'location'
  useEffect(() => {
    console.log(
      "Verificando usuário porque a rota mudou para:",
      location.pathname
    );
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setUser(null);
    }
    // ✅ CORREÇÃO: Adicione 'location' ao array de dependências
  }, [location]);

  const showNavbar = location.pathname !== "/login";

  // Lembre-se de ajustar 'user.type' para 'user.role' se sua API usa 'role'
  const userRole = user ? user.role?.toLowerCase() : "visitor";

  // Não há necessidade de um switch se a Navbar é sempre a mesma
  // const getNavbar = () => <NavBar user={user} />;

  return (
    <>
      {/* A condição para mostrar/esconder a Navbar está perfeita */}
      {showNavbar && <NavBar user={user} />}

      <main>
        <Routes>
          <Route path="/" element={<HomeAll />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/search" element={<SearchResultsPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
