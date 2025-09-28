import { useEffect, useState } from "react";
import api from "../api/node";

export default function Users() {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState({
    username: "",
    email: ""
  });

  // GET /users
  useEffect(() => {
    api.get("/users")
      .then(r => setRows(r.data))
      .catch(err => console.error("Error al obtener usuarios:", err));
  }, []);

  // POST /users
  const create = async () => {
    try {
      await api.post(
        "/users",
        form,
        { headers: { "Content-Type": "application/json" } }
      );
      const { data } = await api.get("/users");
      setRows(data);
      setForm({ username: "", email: "" });
    } catch (err) {
      console.error("Error al crear usuario:", err);
      alert("Error al crear usuario (revisa los campos requeridos)");
    }
  };

  return (
    <div>
      <h1>Usuarios</h1>
      <ul>
        {rows.map(u => (
          <li key={u._id}>
            {u.username} — {u.email}
          </li>
        ))}
      </ul>

      <h2>Nuevo Usuario</h2>
      <input
        placeholder="Username"
        value={form.username}
        onChange={e => setForm({ ...form, username: e.target.value })}
      />
      <input
        placeholder="Email"
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
      />
      <button onClick={create}>Crear</button>
    </div>
  );
}