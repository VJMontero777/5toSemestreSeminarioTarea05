import React from "react";

export default function Ayuda() {
  return (
    <section className="container">
      <h2 className="section-title">Ayuda</h2>
      <div className="card" style={{ marginBottom: 14 }}>
        <details open>
          <summary><strong>¿Cómo agrego productos al carrito?</strong></summary>
          <p className="meta">Haz clic en <em>Agregar</em> en la tarjeta del producto.</p>
        </details>
        <hr />
        <details>
          <summary><strong>¿Dónde veo el total?</strong></summary>
          <p className="meta">En la página <em>Carrito</em> puedes ajustar cantidades y ver el total actualizado.</p>
        </details>
        <hr />
        <details>
          <summary><strong>¿Cómo contacto con la tienda?</strong></summary>
          <p className="meta">En <em>Contacto</em> completa el formulario o escríbenos a hola@artesanias.pe.</p>
        </details>
      </div>
      <div className="card">
        <h3 style={{ marginTop: 0 }}>Soporte</h3>
        <p className="meta">L–V 9:00–18:00</p>
        <p className="meta">soporte@artesanias.pe · +51 999 999 999</p>
      </div>
    </section>
  );
}
