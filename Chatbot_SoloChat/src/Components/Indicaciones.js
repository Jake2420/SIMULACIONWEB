import React from "react";
import "../index.css";
import logoInicial from "../btn-logo-img/logos.jpg";

const Indicaciones = () => {
  return (
    <div className="sidebar-high">
      <img src={logoInicial} alt="Logo Cofopri" />
      <div className="indicaciones-texto">
            <h2>Bienvenido a CofopriChat</h2>
            <p>En esta seccion podras realizar preguntas con nuestro chatbot sobre nuestro proyectos.</p>
            <p>Estas son tus opciones para poder chatear con nuestro chat bot. Recuerda que cada una de estas opciones hablan sobre distintas partes de nuestro tema</p>
            <ul>
                <li>Consulta de predio por ubicación</li>
                <li>Consulta de predio por propietario</li>
                <li>Manual de Usuario SICUN</li>
            </ul>
      </div>
    </div>
  );
};

export default Indicaciones;
