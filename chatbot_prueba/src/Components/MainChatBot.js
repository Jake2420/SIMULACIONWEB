import React, { Component, useState, useEffect } from "react";
import ChatBot from "react-simple-chatbot";
import { ThemeProvider } from "styled-components";
import ConsultaLLM from "./ConsultaLLM.js";
import logoBot from "../btn-logo-img/rob.svg"
import ConsultaAPIVias from "./Predios/ConsultaAPIVias.js";
import OpcionesPredios from "./Predios/opcionesPredios.js";
import MostrarDetallePredio from "./Predios/MostrarDetallaPredio,.js";
import ConsultaApiPrope from "./Documento/ConsultaAPIPrope.js";
import ResetConsulta from "./resetConsulta.js";
import ConsultaAPIZona from "./Zonas/consultaAPIZona.js";
import MostrarError from "./Predios/MostrarMensajeError.js";
import OpcionesVia from "./OpcionesVia.js";
import MostrarDetalleUnico from "./Predios/MostrarDetallesUnicos.js";
import OpcionesPrope from "./Documento/OpcionesPrope.js";
import MostrarDetalleDocu from "./Documento/MostrarDetalleDocu.js";
import MostrarDetalleUnicoDocu from "./Documento/MostrarDetallesUnicosDoc.js";
import OpcionesZone from "./Zonas/opcionesZonas.js";
import MostrarDetalleZona from "./Zonas/MostrarDetalleZona.js";
import MostrarDetalleUnicoZo from "./Zonas/MostrarDetalleUnicoZo.js";
import MostrarErrorDoc from "./Documento/MostrarErrorDocumentos.js";
import MostrarErrorZoc from "./Zonas/MostrarMensajeErrorZo.js";

const DiseñoChat = {
  background: "#f5f8fb",
  fontFamily: "Arial, sans-serif",
  headerBgColor: "#15299cff",
  headerFontColor: "#fff",
  headerFontSize: "15px",
  botBubbleColor: "#12478b",
  botFontColor: "#fff",
  userBubbleColor: "#dee1e6",
  userFontColor: "#4a4a4a",
};

const steps = [
  {
    id: "intro",
    message: "Hola 👋 ¿Qué tal? Bienvenido al chat bot de COFOPRI",
    trigger: "1",
  },
  {
    id: "1",
    message:
      "Un gusto comunicarme con usted, ¿en qué le podemos ayudar?",
    trigger: "2",
  },
  {
    id: "2",
    options: [
      {value: "1",label: "Consulta de predio por nombre via",trigger: "buscaUbi"},
      { value: "2", label: "Consulta de predio por propietario", trigger: "buscaPrope" },
      { value: "3", label: "Consulta de predio por habilitacion urbana", trigger: "buscaZona" },
    ],
  },
  //VIAS
  {
    id: "buscaUbi",
    message: "Por favor, coloca la direccion: ",
    trigger: "distrito",
  },
  {
    id: "distrito",
    user: true,
    trigger: "consultaVia",
  },
  {
    id: "consultaVia",
    component: <ConsultaAPIVias />,
    asMessage: true,
    waitAction: true,

  },
  {
    id: "mostrarOpciones",
    component: <OpcionesPredios />,
    asMessage: true,
    waitAction: true,
    trigger: "Pregunta",
  },
  // {
  //   id: "mostrarDetallePredio",
  //   component: <MostrarDetallePredio />,
  //   asMessage: true,
  //   trigger: "Pregunta",
  // },
  {
    id: "MostrarDetalleUnicoPre",
    component: <MostrarDetalleUnico />,
    asMessage: true,
    trigger: "Pregunta",
  },
  {
    id : "mostrarError",
    component: <MostrarError />,
    asMessage: true,
    trigger: "Pregunta"
  },
  //PROPIETARIOS
  {
    id: "buscaPrope",
    message: "Por favor, coloca el documento O los nombres completos: ",
    trigger: "documento",
  },
  {
    id: "documento",
    user: true,
    trigger: "consultaDocumento",
  },
  {
    id: "consultaDocumento",
    component: <ConsultaApiPrope/>,
    asMessage: true,
    waitAction: true,
  },
  {
    id: "mostrarOpcionesDocu",
    component: <OpcionesPrope />,
    asMessage: true,
    waitAction: true,
    trigger: "Pregunta",
  },
  // {
  //   id: "mostrarDetalleDocume",
  //   component: <MostrarDetalleDocu />,
  //   asMessage: true,
  //   trigger: "Pregunta",
  // },
  {
    id: "MostrarDetalleUnicoDocume",
    component: <MostrarDetalleUnicoDocu />,
    asMessage: true,
    trigger: "Pregunta",
  },
  {
    id : "mostrarErrorDocu",
    component: <MostrarErrorDoc />,
    asMessage: true,
    trigger: "Pregunta"
  },
  //ZONAS
  {
    id: "buscaZona",
    message: "Por favor, coloca la habilitacion urbana: ",
    trigger: "zona",
  },
  {
    id: "zona",
    user: true,
    trigger: "consultaZona"
  },
  {
    id: "consultaZona",
    component: <ConsultaAPIZona />,
    asMessage: true,
    waitAction: true,
  },
  {
    id: "mostrarOpcionesZon",
    component: <OpcionesZone />,
    asMessage: true,
    waitAction: true,
    trigger: "Pregunta",
  },
  // {
  //   id: "mostrarDetalleZon",
  //   component: <MostrarDetalleZona/>,
  //   asMessage: true,
  //   waitAction: true,
  //   trigger: "Pregunta",
  // },
  {
    id: "mostrarDetalleUnicoZo",
    component: <MostrarDetalleUnicoZo/>,
    asMessage: true,
    waitAction: true,
    trigger: "Pregunta",
  },
  {
    id : "mostrarErrorZo",
    component: <MostrarErrorZoc />,
    asMessage: true,
    trigger: "Pregunta"
  },
  {
    id: "chatInput",
    message: "Escribe tu mensaje para el chat:",
    trigger: "preguntaUsuario",
  },
  {
    id: "preguntaUsuario",
    user: true,
    trigger: "respuestaLlm",
  },
  {
    id: "respuestaLlm",
    component: <ConsultaLLM />,
    asMessage: true,
    waitAction: true,
    trigger: "Pregunta",
  },
  {
    id: "Pregunta",
    message: "¿Qué desea hacer?",
    trigger: "continuar"
  },
  {
    id:'continuar',
    options:[
      {value: "2", label: "Menú Opciones", trigger: "resetConsulta"},
      {value: "3", label: "Salir", trigger: "Adios"},
    ],
  },
  {
    id: "resetConsulta",
    component: <ResetConsulta />,
    asMessage: false,
  },
  {
    id: "Adios",
    message: "¡Un gusto poder ayudarte!",
    trigger:"AdiosUser"
  },
  {
    id:"AdiosUser",
    user:true,
    trigger: "intro"
  }
]

export default class MainChatBot extends Component {
  render() {
    return (
      <div className="chat-container">
        <ThemeProvider theme={DiseñoChat}>
          <div className="chatbot-wrapper">
            <ChatBot
              steps={steps}
              hideHeader = {true}
              botAvatar = {logoBot}
              width="100%"
              customStyle={{ flex: 1, overflowY: "auto" }}
            />
          </div>
        </ThemeProvider>
      </div>
    );
  }
}
