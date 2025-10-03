import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";

/** Rutas de imágenes: primero local (/public/img/*.jpg), si falta usa fallback online */
const local = (name) => `/img/${name}.jpg`;
const fallback = (seed) =>
  `https://picsum.photos/seed/${encodeURIComponent(seed)}/600/400`;

const allProducts = [
  // ——— TUS 4 INICIALES ———
  {
    id: "chullo-04",
    name: "Chullo",
    price: 49.5,
    local: local("chullo"),
    fallback: fallback("chullo andean hat"),
    desc: "Gorro andino tejido a mano.",
    category: "Textiles",
  },
  {
    id: "mate-03",
    name: "Mate Burilado",
    price: 39.0,
    local: local("mate"),
    fallback: fallback("mate gourd peru burilado"),
    desc: "Calabaza grabada con motivos andinos.",
    category: "Tradición",
  },
  {
    id: "poncho-02",
    name: "Poncho de Alpaca",
    price: 189.0,
    local: local("poncho"),
    fallback: fallback("alpaca poncho andean textile"),
    desc: "Textil artesanal, suave y abrigador.",
    category: "Textiles",
  },
  {
    id: "vasija-01",
    name: "Vasija Andina",
    price: 59.9,
    local: local("vasija"),
    fallback: fallback("vasija andina ceramica pottery"),
    desc: "Cerámica tradicional hecha a mano.",
    category: "Cerámica",
  },

  // ——— NUEVOS ———
  {
    id: "ocarina-12",
    name: "Ocarina Andina",
    price: 65.0,
    local: local("ocarina"),
    fallback: fallback("ocarina andean ceramic"),
    desc: "Instrumento de cerámica con acabado artesanal.",
    category: "Instrumentos",
  },
  {
    id: "ekeko-13",
    name: "Ekeko",
    price: 55.0,
    local: local("ekeko"),
    fallback: fallback("ekeko bolivia abundance figurine"),
    desc: "Figurilla tradicional de la abundancia.",
    category: "Tradición",
  },
  {
    id: "cushma-14",
    name: "Cushma",
    price: 199.0,
    local: local("cushma"),
    fallback: fallback("cushma amazonica traditional"),
    desc: "Túnica amazónica elaborada artesanalmente.",
    category: "Textiles",
  },
  {
    id: "alforja-15",
    name: "Alforja",
    price: 89.0,
    local: local("alforja"),
    fallback: fallback("alforja andean woven bag"),
    desc: "Bolso tejido andino con motivos tradicionales.",
    category: "Textiles",
  },
];

const categories = ["Todos", "Textiles", "Cerámica", "Instrumentos", "Tradición"];

export default function ProductList({ onAdd }) {
  const [active, setActive] = useState("Todos");

  const items = useMemo(() => {
    if (active === "Todos") return allProducts;
    const target = active.toLowerCase();
    return allProducts.filter((p) => (p.category || "").toLowerCase() === target);
  }, [active]);

  return (
    <section>
      {/* Filtros (chips) */}
      <div className="container" style={{ marginBottom: 10 }}>
        <div className="filters">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              className={`pill ${active === c ? "pill-active" : ""}`}
              aria-pressed={active === c}
              style={{ color: "#e9edf5" }}   // <— fuerza texto claro
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="container">
        <h2 className="section-title">Productos</h2>

        <motion.div
          className="grid"
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 1 },
            show: { opacity: 1, transition: { staggerChildren: 0.06 } },
          }}
        >
          {items.map((p) => (
            <motion.article
              key={p.id}
              className="card product"
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
              whileHover={{
                y: -4,
                transition: { type: "spring", stiffness: 200, damping: 15 },
              }}
            >
              <div className="product-media">
                <img
                  src={p.local}
                  alt={p.name}
                  loading="lazy"
                  onError={(e) => {
                    if (!e.currentTarget.dataset.fallback) {
                      e.currentTarget.dataset.fallback = "1";
                      e.currentTarget.src = p.fallback;
                    }
                  }}
                />
              </div>

              <h3 style={{ marginTop: 10 }}>{p.name}</h3>
              <p className="meta">{p.desc}</p>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <strong>S/ {p.price.toFixed(2)}</strong>
                <button className="btn btn-ok" onClick={() => onAdd(p)}>
                  Agregar
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
