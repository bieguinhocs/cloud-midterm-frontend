import { useEffect, useState } from "react";
import api from "../api/flask";

export default function Customers() {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    phone: ""
  });

  // GET /customers
  useEffect(() => {
    api.get("/customers")
      .then(r => setRows(r.data))
      .catch(err => console.error("Error al obtener clientes:", err));
  }, []);

  // POST /customers
  const create = async () => {
    try {
      await api.post(
        "/customers",
        form,
        { headers: { "Content-Type": "application/json" } }
      );
      const { data } = await api.get("/customers");
      setRows(data);
      setForm({ name: "", email: "", address: "", phone: "" });
    } catch (err) {
      console.error("Error al crear cliente:", err);
      alert("Error al crear cliente (revisa que todos los campos estén completos)");
    }
  };

  return (
    <div>
      <h1>Clientes</h1>
      <ul>
        {rows.map(x => (
          <li key={x.id}>
            {x.name} — {x.email} — {x.address} — {x.phone}
          </li>
        ))}
      </ul>

      <h2>Nuevo Cliente</h2>
      <input
        placeholder="Nombre"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Email"
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
      />
      <input
        placeholder="Dirección"
        value={form.address}
        onChange={e => setForm({ ...form, address: e.target.value })}
      />
      <input
        placeholder="Teléfono"
        value={form.phone}
        onChange={e => setForm({ ...form, phone: e.target.value })}
      />
      <button onClick={create}>Crear</button>
    </div>
  );
}