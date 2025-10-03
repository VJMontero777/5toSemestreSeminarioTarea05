import React from "react";
import { NavLink, Link } from "react-router-dom";
import { FiPackage, FiShoppingCart, FiMail, FiUserPlus, FiHelpCircle } from "react-icons/fi";

const linkClass = ({ isActive }) => "pill " + (isActive ? "pill-active" : "");

export default function Header({ totalItems = 0 }) {
  return (
    <header className="site-header">
      <div className="header-inner container">
        <Link to="/" className="brand">Tienda de Artesanías</Link>
        <nav>
          <ul className="nav-list">
            <li><NavLink className={linkClass} to="/"><FiPackage style={{marginRight:6}}/>Productos</NavLink></li>
            <li>
              <NavLink className={linkClass} to="/cart">
                <FiShoppingCart style={{marginRight:6}}/>Carrito
                <span className={"badge " + (totalItems ? "" : "hidden")}>{totalItems || 0}</span>
              </NavLink>
            </li>
            <li><NavLink className={linkClass} to="/contact"><FiMail style={{marginRight:6}}/>Contacto</NavLink></li>
            <li><NavLink className={linkClass} to="/register"><FiUserPlus style={{marginRight:6}}/>Registro</NavLink></li>
            <li><NavLink className={linkClass} to="/help"><FiHelpCircle style={{marginRight:6}}/>Ayuda</NavLink></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
