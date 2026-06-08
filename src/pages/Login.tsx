import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";

type LoginForm = {
  username: string;
  password: string;
};

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState<LoginForm>({
    username: "",
    password: ""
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
      const response = await api.post("/login", form);

      localStorage.setItem("access_token", response.data.access_token);

      navigate("/feed");
    } catch (error: any) {
      setMessage(error.response?.data?.error || "Error al iniciar sesión");
    }
  }

  return (
    <section className="card">
      <h1>Iniciar sesión</h1>

      <form onSubmit={handleSubmit}>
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
          placeholder="contraseña"
        />

        <button type="submit">Entrar</button>
      </form>

      {message && <p className="message">{message}</p>}

      <p>
        ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
      </p>
    </section>
  );
}

export default Login;