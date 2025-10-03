// src/components/Footer.js
import React from "react";
import { Link } from "react-router-dom";
import { FiFacebook, FiInstagram, FiTwitter, FiMail, FiPhone } from "react-icons/fi";

export default function Footer(){
  const email = "juniorydiego2020@gmail.com";
  const phoneRaw = "+51953777123";      // para el enlace tel:
  const phoneLabel = "+51 953 777 123"; // cómo se muestra

  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div>
          <h4 className="footer-title">Tienda de Artesanías</h4>
          <p>Artesanías peruanas hechas a mano. Compras seguras, envíos a todo el país.</p>
          <div style={{display:"flex", gap:12, marginTop:10}}>
            <a className="pill" href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FiFacebook/></a>
            <a className="pill" href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FiInstagram/></a>
            <a className="pill" href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><FiTwitter/></a>
          </div>
        </div>

        <div>
          <h4 className="footer-title">Secciones</h4>
          <ul className="link-list">
            <li><Link to="/">Productos</Link></li>
            <li><Link to="/cart">Carrito</Link></li>
            <li><Link to="/contact">Contacto</Link></li>
            <li><Link to="/register">Registro</Link></li>
            <li><Link to="/help">Ayuda</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-title">Contacto</h4>
          <ul className="link-list">
            <li><FiMail style={{marginRight:8}}/> <a href={`mailto:${email}`} aria-label={`Enviar correo a ${email}`}>{email}</a></li>
            <li><FiPhone style={{marginRight:8}}/> <a href={`tel:${phoneRaw}`} aria-label={`Llamar a ${phoneLabel}`}>{phoneLabel}</a></li>
            <li>Jr. Principal 123, Huánuco</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} Artesanías — Todos los derechos reservados.</div>
    </footer>
  );
}
