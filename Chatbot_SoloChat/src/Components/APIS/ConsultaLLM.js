import React, { useEffect, useState } from "react";

const ConsultaLLM = ({ steps, triggerNextStep }) => {
  const consulta = steps?.preguntaUsuario?.value || "";
  const coleccion = "c53b0bf7-ca89-4660-bde3-4d1e9c0464a9";
  const [respuesta, setRespuesta] = useState("Consultando...");

  useEffect(() => {
    async function obtenerRespuesta() {
      try {
        const resp = await fetch("http://127.0.0.1:8235/consultaRAG", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ consulta, coleccion}),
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

    if (consulta) obtenerRespuesta();
    else {
      setRespuesta("No se recibió ninguna pregunta.");
      setTimeout(() => triggerNextStep(), 1500);
    }
  }, [consulta, triggerNextStep]);

  return <div>{respuesta}</div>;
};

export default ConsultaLLM;
