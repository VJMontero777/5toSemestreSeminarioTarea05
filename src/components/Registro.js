import React, { useState } from "react";

export default function Registro() {
  const [form, setForm] = useState({ name: "", email: "", pass: "", confirm: "" });
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = (e) => {
    e.preventDefault();
    if (form.pass !== form.confirm) return alert("Las contraseñas no coinciden");
    alert(`¡Cuenta creada para ${form.name}!`);
    setForm({ name: "", email: "", pass: "", confirm: "" });
  };
  return (
    <section className="container">
      <h2 className="section-title">Registro</h2>
      <form className="card" onSubmit={onSubmit}>
        <div className="row">
          <div>
            <label>Nombre completo</label>
            <input name="name" value={form.name} onChange={onChange} placeholder="Tu nombre" required />
          </div>
          <div>
            <label>Email</label>
            <input type="email" name="email" value={form.email} onChange={onChange} placeholder="tu@correo.com" required />
          </div>
        </div>
        <div className="row" style={{ marginTop: 12 }}>
          <div>
            <label>Contraseña</label>
            <input type="password" name="pass" value={form.pass} onChange={onChange} placeholder="Mínimo 6 caracteres" required />
          </div>
          <div>
            <label>Confirmar contraseña</label>
            <input type="password" name="confirm" value={form.confirm} onChange={onChange} required />
          </div>
        </div>
        <button className="btn btn-primary mt-12">Crear cuenta</button>
      </form>
    </section>
  );
}
