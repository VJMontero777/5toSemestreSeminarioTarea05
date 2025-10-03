import React, { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`¡Gracias por contactarnos, ${formData.name || "amigo"}! Te responderemos a ${formData.email || "tu correo"}.`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="container">
      <h2 className="section-title">Contacto</h2>
      <form className="card" onSubmit={handleSubmit}>
        <div className="row">
          <div>
            <label>Nombre</label>
            <input name="name" value={formData.name} onChange={handleChange} placeholder="Junior Montero" required />
          </div>
          <div>
            <label>Email</label>
            <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="tu@correo.com" required />
          </div>
        </div>
        <div className="row">
          <div style={{ gridColumn: "1 / -1" }}>
            <label>Mensaje</label>
            <textarea name="message" rows="4" value={formData.message} onChange={handleChange} placeholder="Escribe tu mensaje..." />
          </div>
        </div>
        <hr />
        <button className="btn btn-primary" type="submit">Enviar</button>
      </form>
    </section>
  );
}
