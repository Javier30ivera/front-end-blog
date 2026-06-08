import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";

type RegisterForm = {
  name: string;
  email: string;
  username: string;
  password: string;
  profileImageUrl: string;
};

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState<RegisterForm>({
    name: "",
    email: "",
    username: "",
    password: "",
    profileImageUrl: ""
  });

  const [message, setMessage] = useState("");

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;

    setForm({
      ...form,
      [name]: value
    });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    try {
      const payload = {
        ...form,
        profileImageUrl: form.profileImageUrl || undefined
      };

      await api.post("/register", payload);

      navigate("/login");
    } catch (error: any) {
      setMessage(error.response?.data?.error || "Error al registrar usuario");
    }
  }

  return (
    <section className="card">
      <h1>Registro</h1>

      <form onSubmit={handleSubmit}>
        <label>Nombre</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Nombre completo"
        />

        <label>Correo</label>
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="correo@example.com"
        />

        <label>Usuario</label>
        <input
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="usuario"
        />

        <label>Contraseña</label>
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="mínimo 8 caracteres"
        />

        <label>Foto de perfil URL opcional</label>
        <input
          name="profileImageUrl"
          value={form.profileImageUrl}
          onChange={handleChange}
          placeholder="https://example.com/photo.jpg"
        />

        <button type="submit">Crear cuenta</button>
      </form>

      {message && <p className="message">{message}</p>}

      <p>
        ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
      </p>
    </section>
  );
}

export default Register;