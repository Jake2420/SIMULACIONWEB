const OpcionesVia = ({ steps, triggerNextStep }) => {
  const data = steps.consultaVia?.value?.data;

  if (!Array.isArray(data)) return null;
  if (data.length > 11) {
    return (
      <p>
        <strong>
          Tu consulta trae demasiados resultados, sé más específico
        </strong>
        <br />
        Cantidad: {data.length}
      </p>
    );
  }

  return (
    <div>
      <p>
        <strong>Tu consulta trae estos resultados ¿Cuál desea saber?</strong>
      </p>
      {data.map(item => (
        <button
          key={item.codigoUnidadAdministrativa}
          style={{
            display: "block",
            margin: "6px 0",
            padding: "8px",
            width: "100%",
            cursor: "pointer",
          }}
          onClick={() =>
            triggerNextStep({
              value: item,
              trigger: "detalleVia"
            })
          }
        >
          PROPIETARIO {item.nombrePropietario || "SIN NOMBRE"}
        </button>
      ))}
    </div>
  );
};

export default OpcionesVia;