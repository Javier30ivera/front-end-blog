import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";

type UserProfile = {
  id: number;
  name: string;
  email: string;
  username: string;
  profileImageUrl: string | null;
  createdAt: string;
};

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState<UserProfile | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadProfile() {
    try {
      setLoading(true);

      const response = await api.get("/me");

      setUser(response.data);
    } catch (error: any) {
      if (
        error.response?.status === 400 ||
        error.response?.status === 401 ||
        error.response?.status === 403
      ) {
        localStorage.removeItem("access_token");
        navigate("/login");
        return;
      }

      setMessage(error.response?.data?.error || "Error al cargar perfil");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProfile();
  }, []);

  if (loading) {
    return (
      <section className="card profile-card">
        <p>Cargando perfil...</p>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="card profile-card">
        <h1>Perfil</h1>
        <p>No se encontró información del usuario.</p>
        {message && <p className="message">{message}</p>}
      </section>
    );
  }

  const profileImage =
    user.profileImageUrl || "https://i.pravatar.cc/150?img=5";

  return (
    <section className="card profile-card">
      <div className="profile-header">
        <img
          className="profile-image"
          src={profileImage}
          alt="Foto de perfil"
        />

        <div>
          <h1>{user.name}</h1>
          <p className="profile-username">@{user.username}</p>
          <span className="profile-badge">Usuario autenticado</span>
        </div>
      </div>

      <div className="profile-info">
        <div className="profile-info-item">
          <span>Correo</span>
          <strong>{user.email}</strong>
        </div>

        <div className="profile-info-item">
          <span>Usuario</span>
          <strong>{user.username}</strong>
        </div>

        <div className="profile-info-item">
          <span>Fecha de registro</span>
          <strong>{new Date(user.createdAt).toLocaleString()}</strong>
        </div>
      </div>

      {!user.profileImageUrl && (
        <p className="profile-note">
          No se proporcionó una foto de perfil. Se muestra una imagen temporal.
        </p>
      )}

      {message && <p className="message">{message}</p>}

      <div className="profile-actions">
        <Link className="button-link" to="/feed">
          Ir al feed
        </Link>

        <Link className="button-link secondary" to="/change-password">
          Cambiar contraseña
        </Link>
      </div>
    </section>
  );
}

export default Profile;