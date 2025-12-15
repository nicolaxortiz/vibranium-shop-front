import React from "react";
import "../styles/Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Vibranium Fitness</h3>
          <p>
            Maquinaria profesional para gimnasios, diseñada para rendimiento y
            durabilidad.
          </p>
        </div>

        <div className="footer-section">
          <h4>Contacto</h4>
          <p>Email: lcristiansney@gmail.com</p>
          <p>Tel: +57 318 4988165</p>
        </div>

        <div className="footer-section">
          <h4>Ubicación</h4>
          <p>Carrera 10 #22-67 Bucaramanga, Barrio Girardot </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} Vibranium Fitness. Todos los
          derechos reservados.
        </p>
      </div>
    </footer>
  );
}
