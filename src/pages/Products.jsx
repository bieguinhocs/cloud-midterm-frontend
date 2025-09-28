import { useEffect, useState } from "react";
import api from "../api/spring";

export default function Products() {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: 0,
    stock: 0,
    categoryId: 1 // valor por defecto
  });

  // GET /products?page=0&size=10&sort=id,desc
  const fetchProducts = async () => {
    try {
      const { data } = await api.get("/products?page=0&size=10&sort=id,desc");
      setRows(data.content);
    } catch {
      alert("Error al obtener productos");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // POST /products
  const create = async () => {
    try {
      await api.post(
        "/products",
        {
          name: form.name,
          description: form.description,
          price: form.price,
          stock: form.stock,
          category: { id: form.categoryId }
        },
        { headers: { "Content-Type": "application/json" } }
      );

      // refrescar lista con los más recientes
      await fetchProducts();
      setForm({ name: "", description: "", price: 0, stock: 0, categoryId: 1 });
    } catch {
      alert("Error al crear producto (revisa los campos requeridos)");
    }
  };

  return (
    <div>
      <h1>Productos</h1>
      <ul>
        {rows.map(p => (
          <li key={p.id}>
            {p.name} — ${p.price} — stock: {p.stock} — categoría: {p.category?.title}
          </li>
        ))}
      </ul>

      <h2>Nuevo Producto</h2>
      <input
        placeholder="Nombre"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Descripción"
        value={form.description}
        onChange={e => setForm({ ...form, description: e.target.value })}
      />
      <input
        placeholder="Precio"
        type="number"
        value={form.price}
        onChange={e => setForm({ ...form, price: parseFloat(e.target.value) || 0 })}
      />
      <input
        placeholder="Stock"
        type="number"
        value={form.stock}
        onChange={e => setForm({ ...form, stock: parseInt(e.target.value) || 0 })}
      />
      <select
        value={form.categoryId}
        onChange={e => setForm({ ...form, categoryId: parseInt(e.target.value) })}
      >
        <option value={1}>Electrónica</option>
        <option value={2}>Ropa</option>
        <option value={3}>Hogar</option>
        <option value={4}>Deporte</option>
        <option value={5}>Libros</option>
      </select>
      <button onClick={create}>Crear</button>
    </div>
  );
}