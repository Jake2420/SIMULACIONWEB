import React, { Component, useState, useEffect } from "react";
import ChatBot from "react-simple-chatbot";
import { ThemeProvider } from "styled-components";
import ConsultaLLM from "./APIS/ConsultaLLM.js";
import logoBot from "../btn-logo-img/rob.svg"
import ResetConsulta from "./resetConsulta.js";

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
    trigger: "chatInput",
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
      {value: "2", label: "Continuar Hablando", trigger: "chatInput"},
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
