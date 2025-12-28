import React, { useEffect, useRef, useState } from "react";
import MostrarDetalleZona from "./MostrarDetalleZona";

const OpcionesZone = ({ steps, triggerNextStep }) => {
  const consulta = steps?.consultaZona?.value;
  const [zonaSeleccionada, setZonaSeleccionada] = useState(null);
  const [imgError, setImgError] = useState(false);
  const yaAvanzo = useRef(false)

  useEffect(() => {
      if (!yaAvanzo.current) {
        yaAvanzo.current = true;
  
        setTimeout(() => {
          triggerNextStep({ trigger: "Pregunta" });
        }, 300); 
      }
    }, [consulta, triggerNextStep]);

  if (!Array.isArray(consulta)) return null;
  if (consulta.length <= 1) return null;
 
  if (consulta.length > 11) {
    return (
      <p>
        <strong>
          Tu consulta trae {consulta.length} resultados.
          Debe ser mas especifico
        </strong>
      </p>
    );
  }

  return (
    <div>
      <p>
        <strong>Tu consulta trae estos resultados ¿Cuál desea saber?</strong>
      </p>

      {consulta.map((item, index) => (
        <button
          key={index}
          style={{
            margin: "6px 0",
            padding: "8px",
            width: "100%",
            background : "#278bdd",
            color: "#ffffff",
            border: "none",
            fontSize: "14px",
            borderRadius: "20px", 
            cursor: "pointer"
          }}
          onClick={() => setZonaSeleccionada(item)}
        >
          Código Unidad Administrativa:  {item.codigoUnidadAdministrativa || 0}
          <br></br>
          Propietario:{item.nombrePropietario || "SIN NOMBRE"}
        </button>
      ))}
      <div style={{ marginTop: "10px" }}>
        <p>Imagen del predio</p>

        {!consulta?.[0]?.img || imgError ? (
          <div
            style={{
              padding: "20px",
              textAlign: "center",
              color: "#fff",
              border: "1px dashed #ccc",
              borderRadius: "6px"
            }}
          >
            Imagen no disponible
          </div>
        ) : (
          <img
            src={`data:image/jpeg;base64,${consulta[0].img}`}
            alt="Predio"
            onError={() => setImgError(true)}
            style={{
              maxWidth: "100%",
              border: "1px solid #ccc",
              borderRadius: "6px"
            }}
          />
        )}
      </div>
      {zonaSeleccionada && (
        <MostrarDetalleZona
          item={zonaSeleccionada}
          onClose={() => setZonaSeleccionada(null)}
        />
      )}
    </div>
  );
};

export default OpcionesZone;
