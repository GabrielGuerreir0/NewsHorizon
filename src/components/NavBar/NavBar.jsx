import React from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import "./NavBar.css";
import { useState } from "react";

// --- ÍCONES SVG ---
const SearchIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const LoginIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
    <polyline points="10 17 15 12 10 7"></polyline>
    <line x1="15" y1="12" x2="3" y2="12"></line>
  </svg>
);

const UserIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const LogoutIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
    <polyline points="16 17 21 12 16 7"></polyline>
    <line x1="21" y1="12" x2="9" y2="12"></line>
  </svg>
);

function NavBar({ user }) {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const isVisitor = !user;
  const isJournalist = user?.role === "JOURNALIST";
  const isEditor = user?.role === "EDITOR";

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate("/", { state: { q: searchTerm } });
      setSearchTerm("");
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="navbar-brand">
          NEWS HORIZON
        </Link>
        <ul className="navbar-links">
          <li>
            <NavLink to="/esportes">Esportes</NavLink>
          </li>
          <li>
            <NavLink to="/economia">Economia</NavLink>
          </li>
          <li>
            <NavLink to="/inovacao">Inovação</NavLink>
          </li>
          <li>
            <NavLink to="/industria">Indústria</NavLink>
          </li>
          <li>
            <NavLink to="/cultura">Cultura</NavLink>
          </li>

          {/* Minhas Publicações para Jornalistas e Editores */}
          {(isJournalist || isEditor) && (
            <li>
              <NavLink to="/my-publish">
                {isEditor ? "Todas Publicações" : "Minhas Publicações"}
              </NavLink>
            </li>
          )}
        </ul>
      </div>

      <div className="navbar-right">
        {isVisitor ? (
          <>
            <form className="search-container" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Buscar artigos"
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button type="submit" className="search-button">
                <SearchIcon />
              </button>
            </form>
            <Link to="/login" className="navbar-login">
              Login <LoginIcon />
            </Link>
          </>
        ) : (
          <div className="user-profile-actions">
            <div className="user-profile">
              <UserIcon />
              <span>{user.name}</span>
            </div>
            <button
              onClick={handleLogout}
              className="logout-button"
              title="Sair"
            >
              <LogoutIcon />
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default NavBar;
