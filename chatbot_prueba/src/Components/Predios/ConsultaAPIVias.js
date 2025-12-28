import React, { useEffect, useRef, useState } from "react";

const ConsultaAPIVias = ({ steps, triggerNextStep }) => {
  const direccion = steps?.distrito?.value || "";
  const token = "eyJraWQiOiI4YzExOWQyNS05YTVmLTQyZjctYjg4ZS0wMjNhNmUxNzdkZDgiLCJhbGciOiJSUzI1NiJ9.eyJOb21icmUiOiJNQVJDTyBBTlRPTklPLCBTQUFWRURSQSBDQVNUUk8iLCJvd25lciI6IlNJQ1UgLSBBdXRlbnRpY2FjacOzbiIsInN1YiI6IjQ1OTU0NTcxIiwidG9rZW5JZCI6ImRjMDM1NDZiLWU0YTktNDY4ZC05MGZiLTJlMTg2ZTk1ZGZiMiIsInJvbGVzIjpbIklOU1BFQ1RPUiIsIlNVUEVSVklTT1IiLCJRQSBJTlRFUk5PIl0sImlzcyI6Imh0dHA6Ly8xNzIuMTYuMTYuMzM6ODA5NSIsImNvZGlnb19vcmdhbml6YWNpb24iOjUsInViaWdlbyI6IjE1MDEzMyIsIm5vbWJyZV9vcmdhbml6YWNpb24iOiJVTklEQUQgRUpFQ1VUT1JBIDAwMyIsImNvZGlnb191c3VhcmlvIjo3LCJub21icmVfcHJvdmVlZG9yIjoiIiwiY29kaWdvX3Byb3ZlZWRvciI6MCwiZGF0ZV9yZXF1ZXN0IjoiMjAyNS0xMi0xOVQxODozMTo0Ni4zODAwNzE0NjAiLCJhdWQiOiJhcHAtbW92aWwtc2ljdSIsIm5iZiI6MTc2NjE4NzEwNiwic2NvcGUiOlsicmVhZCIsIndyaXRlIl0sImlkX21vZHVsbyI6MTIsImlkIjoyLCJleHAiOjE3NjYyMDg3MDYsImlhdCI6MTc2NjE4NzEwNn0.ZrC458mYW0_LNeBtTkGSraYgD-10UZVNdunCwblKQhTsgFsvn-oJWclsulN18xI400C7FHKkstv1Com24gqYJxPUy5pR3ukFpB4ZjgKY_qWAXzwZ6zDlBnV4wqqRwZrlAtcV8mzQ4-XSTB1Y3ilSu7zigUfNBAU2Bn7dGUx5pDUfBrD37YxLA7eMg1WyDaGo-7LF67XTmfPklEL5beFFH-DYdCqrg5dgMDQrekNiRPUWQ67Wre3HA388V4Kmcn-PeT_oKdVyADlJNE-s9K6vy7DFKTfyo-I4xtcdZvAM1ejJ7hCMxqR_n82mlwm7V6dErJs2lWmYyABK6O2xcba4Bw";

  const [respuesta, setRespuesta] = useState("Consultando...");
  const ejecutado = useRef(false);

  useEffect(() => {
    if (!direccion) return;
    if (ejecutado.current) return;

    ejecutado.current = true;
    let activo = true;              

    const consultar = async () => {
      try {
        const resp = await fetch("http://127.0.0.1:8235/normalizacionVia", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ direccion, token }),
        });

        if (!activo) return;

        const data = await resp.json();
        console.log(data);

        if (!activo) return;

        if (data.status === "ok") {
          setRespuesta(`Consulta realizada: 
              - LIMA 
              - LIMA 
              - SAN MIGUEL 
              - ${data.TIPO_VIA} 
              - ${data.NOMBRE_VIA} 
              - ${data.NUMERO_VIA}`);

          triggerNextStep({
            value: data.data,
            trigger:
              data.cantidad > 1
                ? "mostrarOpciones"
                : "MostrarDetalleUnicoPre",
          });
        } else {
          setRespuesta(`No se pudo procesar la dirección.`);
          triggerNextStep({
            value: data,
            trigger: "mostrarError",
          });
        }
      } catch (e) {
        if (!activo) return;
        setRespuesta("Error al conectar con el servidor.");
      }
    };

    consultar();

    return () => {
      activo = false;
    };
  }, [direccion, triggerNextStep]);

  return <div>{respuesta}</div>;
};

export default ConsultaAPIVias;
