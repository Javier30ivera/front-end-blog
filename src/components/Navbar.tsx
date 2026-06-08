import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("access_token");

  function handleLogout() {
    localStorage.removeItem("access_token");
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <h2>Blog Test</h2>

      <div className="nav-links">
        {!token && <Link to="/login">Login</Link>}
        {!token && <Link to="/register">Registro</Link>}

        {token && <Link to="/feed">Feed</Link>}
        {token && <Link to="/me">Perfil</Link>}
        {token && <Link to="/change-password">Cambiar contraseña</Link>}

        {token && (
          <button type="button" onClick={handleLogout}>
            Cerrar sesión
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;