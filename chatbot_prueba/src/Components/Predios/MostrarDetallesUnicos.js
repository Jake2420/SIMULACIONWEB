import { useEffect, useState } from "react";
import obtenerIMG from "../APIS/ApiIMG";

const MostrarDetalleUnico = ({ steps }) => {
  const data = steps?.consultaVia?.value;
  const item = Array.isArray(data) ? data[0] : null;
  const [imgError, setImgError] = useState(false);
  if (!item) {
    return (
      <div>
        No se encontró el registro.
      </div>
      );
  }

  return (
    <div>
      <p><strong>Predio encontrado</strong></p>
      <p>Unidad Administrativa: {item.codigoUnidadAdministrativa}</p>
      <p>Dirección: {item.direccion}</p>
      <p>Propietario: {item.nombrePropietario}</p>
      <p>Tipo Documento: {item.tipoDocPropietario}</p>
      <p>Numero Documento: {item.numeroDocPropietario}</p>
      <a
        href={`data:application/pdf;base64,${item.pdf}`}
        download={`Ficha_${item.codigoUA}.pdf`}
        style={{
          color: "#ffffff",
        }}
      >
        Descarga la ficha Catastral
      </a>
      <div style={{ marginTop: "10px" }}>
        <p>Imagen del predio</p>

        {!item?.img || imgError ? (
          <div
            style={{
              padding: "20px",
              textAlign: "center",
              color: "#fff",
              border: "1px dashed #ccc",
              borderRadius: "6px",
            }}
          >
            Imagen no disponible
          </div>
        ) : (
          <img
            src={`data:image/jpeg;base64,${item.img}`}
            alt="Predio"
            onError={() => setImgError(true)}
            style={{
              maxWidth: "100%",
              border: "1px solid #ccc",
              borderRadius: "6px",
            }}
          />
        )}
      </div>
    </div>
  );
};

export default MostrarDetalleUnico;
