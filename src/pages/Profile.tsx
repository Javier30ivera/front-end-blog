import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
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
      <section className="card">
        <p>Cargando perfil...</p>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="card">
        <p>No se encontró información del usuario.</p>
        {message && <p className="message">{message}</p>}
      </section>
    );
  }

  return (
    <section className="card">
      <h1>Mi perfil</h1>

      {user.profileImageUrl && (
        <img
          className="profile-image"
          src={user.profileImageUrl}
          alt="Foto de perfil"
        />
      )}

      <p>
        <strong>Nombre:</strong> {user.name}
      </p>

      <p>
        <strong>Usuario:</strong> @{user.username}
      </p>

      <p>
        <strong>Correo:</strong> {user.email}
      </p>

      <p>
        <strong>Fecha de registro:</strong>{" "}
        {new Date(user.createdAt).toLocaleString()}
      </p>

      {message && <p className="message">{message}</p>}
    </section>
  );
}

export default Profile;