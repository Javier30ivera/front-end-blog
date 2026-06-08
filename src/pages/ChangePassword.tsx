import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

type PasswordForm = {
  currentPassword: string;
  newPassword: string;
};

function ChangePassword() {
  const navigate = useNavigate();

  const [form, setForm] = useState<PasswordForm>({
    currentPassword: "",
    newPassword: ""
  });

  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");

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
    setSuccess("");

    if (form.newPassword.length < 8) {
      setMessage("La nueva contraseña debe tener al menos 8 caracteres");
      return;
    }

    try {
      await api.post("/change-password", form);

      setSuccess("Contraseña actualizada correctamente. Inicia sesión nuevamente.");

      localStorage.removeItem("access_token");

      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch (error: any) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        setMessage(error.response?.data?.error || "No autorizado");
        return;
      }

      setMessage(error.response?.data?.error || "Error al cambiar contraseña");
    }
  }

  return (
    <section className="card">
      <h1>Cambiar contraseña</h1>

      <form onSubmit={handleSubmit}>
        <label>Contraseña actual</label>
        <input
          name="currentPassword"
          type="password"
          value={form.currentPassword}
          onChange={handleChange}
          placeholder="Contraseña actual"
        />

        <label>Nueva contraseña</label>
        <input
          name="newPassword"
          type="password"
          value={form.newPassword}
          onChange={handleChange}
          placeholder="Mínimo 8 caracteres"
        />

        <button type="submit">Actualizar contraseña</button>
      </form>

      {message && <p className="message">{message}</p>}
      {success && <p className="success">{success}</p>}
    </section>
  );
}

export default ChangePassword;