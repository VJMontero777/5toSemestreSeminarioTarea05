import React, { useMemo } from "react";
import { Link } from "react-router-dom";

export default function Cart({ cart, onQty, onRemove }) {
  const total = useMemo(
    () => cart.reduce((a, i) => a + i.price * (i.qty || 1), 0),
    [cart]
  );

  if (!cart.length) {
    return (
      <section className="container">
        <h2 className="section-title">Carrito</h2>
        <div className="card empty">
          Tu carrito está vacío. <Link to="/">Ver productos</Link>
        </div>
      </section>
    );
  }

  const fmt = (n) => `S/ ${n.toFixed(2)}`;

  return (
    <section className="container">
      <h2 className="section-title">Carrito</h2>
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Producto</th>
              <th>Precio</th>
              <th>Cantidad</th>
              <th>Subtotal</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {cart.map((i) => {
              const q = i.qty || 1;
              return (
                <tr key={i.id}>
                  <td>{i.name}</td>
                  <td>{fmt(i.price)}</td>
                  <td>
                    {/* Control vertical: + arriba, input al lado, − abajo */}
                    <div className="qty qty-vert" role="group" aria-label="Cantidad">
                      <button
                        type="button"
                        className="qty-btn qty-inc"
                        aria-label="Aumentar cantidad"
                        onClick={() => onQty(i.id, q + 1)}
                      >
                        +
                      </button>

                      {/* TEXT + inputMode para evitar flechitas nativas */}
                      <input
                        className="qty-input"
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        value={String(q)}
                        aria-label="Cantidad"
                        onChange={(e) => {
                          const onlyDigits = e.target.value.replace(/\D+/g, "");
                          const v = Math.max(1, parseInt(onlyDigits || "1", 10));
                          onQty(i.id, v);
                        }}
                        onBlur={(e) => {
                          const onlyDigits = e.target.value.replace(/\D+/g, "");
                          const v = Math.max(1, parseInt(onlyDigits || "1", 10));
                          if (String(v) !== e.target.value) e.target.value = String(v);
                          onQty(i.id, v);
                        }}
                      />

                      <button
                        type="button"
                        className="qty-btn qty-dec"
                        aria-label="Disminuir cantidad"
                        disabled={q <= 1}
                        onClick={() => onQty(i.id, Math.max(1, q - 1))}
                      >
                        −
                      </button>
                    </div>
                  </td>
                  <td>{fmt(i.price * q)}</td>
                  <td>
                    <button
                      className="btn btn-danger"
                      type="button"
                      onClick={() => onRemove(i.id)}
                    >
                      Quitar
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="3" style={{ textAlign: "right" }}>
                Total
              </td>
              <td colSpan="2">
                <strong>{fmt(total)}</strong>
              </td>
            </tr>
          </tfoot>
        </table>

        <div style={{ marginTop: 12 }}>
          <Link className="btn btn-ghost" to="/">
            Seguir comprando
          </Link>
        </div>
      </div>
    </section>
  );
}
