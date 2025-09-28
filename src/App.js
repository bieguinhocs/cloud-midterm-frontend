import { BrowserRouter, Routes, Route } from "react-router-dom";
import Customers from "./pages/Customers";
import Users from "./pages/Users";
import Products from "./pages/Products";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Customers />} />
        <Route path="/users" element={<Users />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    </BrowserRouter>
  );
}