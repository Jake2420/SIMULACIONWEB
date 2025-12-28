import React from "react";
import MainChatBot from "./MainChatBot";
import "../index.css";
import manuLate from "../btn-logo-img/menu-lateral.svg"
import inicio from "../btn-logo-img/inicio.svg"
import cerrar from "../btn-logo-img/cerrar-sesion-.svg"
import logoBot from "../btn-logo-img/Logo-rob.svg" 
import Indicaciones from "./Indicaciones";

const ChatLayout = () => {
  return (
    <div>
      {/* Encabezado */}
      
        {/*<header>
         <div className="texto-header">
          <button className="boton_header">
            <img src={manuLate} alt="menu" />
          </button>
          <h1>CofopriChat pregúntale al que sí sabe</h1>
        </div>
        <div className="imagenes-header">
          <button className="boton_header">
            <img src={inicio} alt="inicio" />
          </button>
          <button className="boton_header">
            <img src={cerrar} alt="cerrar" />
          </button>
        </div> 
        </header>*/}
      

      {/* Contenedor principal */}
      <main className="container">
        {/* Sidebar izquierda */}
        <section className="sidebar">
          {/* <Indicaciones /> */}
        </section>

        {/* Chat derecha */}
        <section className="chat">
          <div className="chat-box">
            <div className="chat-container">
              <div className="chat-header">
                <img style={{ height: "50px" }} src={logoBot}></img>
                <h3>Consulta direcciones mediante Inteligencia Artificial</h3>
              </div>
              <MainChatBot />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ChatLayout;
