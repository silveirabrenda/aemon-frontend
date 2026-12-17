import { Link } from "react-router";
import { useState } from "react";
import { useAuth } from "../context/AuthProvider";

export const Navbar = () => {
  const { user, isAdmin, logout } = useAuth();
  const [logoutError, setLogoutError] = useState("");

  async function handleLogout() {
    setLogoutError("");
    try {
      await logout();
    } catch {
      setLogoutError("Não foi possível encerrar a sessão. Tente novamente.");
    }
  }

  return (
    <nav className="top-header" aria-label="Navegação principal">
      <Link to="/" className="logo" aria-label="ÆMON - início">ÆMON</Link>
      <div className="nav-menu">
        <Link to="/">Início</Link>
        {isAdmin && <Link to="/gerenciar">Gerenciar</Link>}
        <Link to="/aprenda">Aprenda</Link>
        <Link to="/#simule">Simule</Link>
        <Link to="/contato">Contato</Link>
        {user ? (
          <>
            <span className="nav-user">{user.name}</span>
            <button type="button" className="nav-button" onClick={handleLogout}>Sair</button>
          </>
        ) : (
          <>
            <Link to="/login">Entrar</Link>
            <Link to="/cadastro">Cadastrar</Link>
          </>
        )}
      </div>
      {logoutError && <span className="nav-error" role="alert">{logoutError}</span>}
    </nav>
  );
};
