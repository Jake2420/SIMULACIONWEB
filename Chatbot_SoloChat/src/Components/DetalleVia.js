const DetalleVia = ({ steps }) => {
  const item = steps.opcionesVia?.value;

  if (!item) return null;
  if (item.length === 0){
    return (
      <div>
        <p><strong>No se encontraron datos</strong></p>
      </div>
    )
  }

  return (
    <div>
      <p><strong>Predio seleccionado</strong></p>
      <p>Unidad Administrativa: {item.codigoUnidadAdministrativa}</p>
      <p>Direccion: {item.direccion}</p>
      <p>Nombre Propietario: {item.nombrePropietario}</p>
      <p>Tipo Documento: {item.tipoDocPropietario}</p>
      <p>Documento: {item.numeroDocPropietario}</p>
    </div>
  );
};

export default DetalleVia;