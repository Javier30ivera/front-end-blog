import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const token = localStorage.getItem("access_token");
  const isAuthenticated = Boolean(token);

  function handleLogout() {
    localStorage.removeItem("access_token");
    navigate("/login");
  }

  return (
    <header className="app-header">
      <nav className="navbar">
        <Link to={isAuthenticated ? "/feed" : "/login"} className="brand">
          <span className="brand-icon">B</span>
          <div>
            <strong>Blog Test</strong>
            <small>Technical Evaluation</small>
          </div>
        </Link>

        <div className="nav-links">
          {!isAuthenticated && (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Login
              </NavLink>

              <NavLink
                to="/register"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Registro
              </NavLink>
            </>
          )}

          {isAuthenticated && (
            <>
              <NavLink
                to="/feed"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Feed
              </NavLink>

              <NavLink
                to="/me"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Perfil
              </NavLink>

              <NavLink
                to="/change-password"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Seguridad
              </NavLink>

              <button type="button" className="logout-button" onClick={handleLogout}>
                Cerrar sesión
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;