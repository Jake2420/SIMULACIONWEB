import React, { useEffect, useState } from "react";

const ConsultaLLM = ({ steps, triggerNextStep }) => {
  const pregunta = steps?.preguntaUsuario?.value || "";
  const [respuesta, setRespuesta] = useState("Consultando...");

  useEffect(() => {
    async function obtenerRespuesta() {
      try {
        const resp = await fetch("http://127.0.0.1:8235/consulta", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pregunta }),
        });

        const data = await resp.json();

        const texto =
          data.status === "ok"
            ? data.mensaje
            : "No tengo información para responder esa pregunta.";

        setRespuesta(texto);

        setTimeout(() => triggerNextStep(), 1500);
      } catch (e) {
        setRespuesta("Error al conectar con el servidor.");
        setTimeout(() => triggerNextStep(), 1500);
      }
    }

    if (pregunta) obtenerRespuesta();
    else {
      setRespuesta("No se recibió ninguna pregunta.");
      setTimeout(() => triggerNextStep(), 1500);
    }
  }, [pregunta, triggerNextStep]);

  return <div>{respuesta}</div>;
};

export default ConsultaLLM;
