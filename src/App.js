import React, { useMemo, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";
import { motion } from "framer-motion";

import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import ContactForm from "./components/ContactForm";
import Registro from "./components/Registro"; // ← nombres en español
import Ayuda from "./components/Ayuda";
import Footer from "./components/Footer";

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => {
      const i = prev.findIndex((p) => p.id === product.id);
      if (i >= 0) {
        const clone = [...prev];
        clone[i] = { ...clone[i], qty: (clone[i].qty || 1) + 1 };
        return clone;
      }
      return [...prev, { ...product, qty: 1 }];
    });
    toast.success(`${product.name} agregado al carrito`);
  };

  const updateQty = (id, qty) =>
    setCart((prev) => prev.map((p) => (p.id === id ? { ...p, qty } : p)));

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
    toast("Producto quitado", { icon: "🗑️" });
  };

  const totalItems = useMemo(
    () => cart.reduce((a, b) => a + (b.qty || 1), 0),
    [cart]
  );

  return (
    <>
      <Header totalItems={totalItems} />

      <motion.main
        className="container"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <Routes>
          <Route path="/" element={<ProductList onAdd={addToCart} />} />
          <Route
            path="/cart"
            element={<Cart cart={cart} onQty={updateQty} onRemove={removeFromCart} />}
          />
          <Route path="/contact" element={<ContactForm />} />
          <Route path="/register" element={<Registro />} />
          <Route path="/help" element={<Ayuda />} />
          <Route path="*" element={<div>404: Página no encontrada</div>} />
        </Routes>
      </motion.main>

      <Footer />
      <Toaster position="top-center" />
    </>
  );
}
