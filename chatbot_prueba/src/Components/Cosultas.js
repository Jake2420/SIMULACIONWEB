const getConsultaData = (steps) => {
  const fuentes = [
    steps?.consultaVia?.value,
    steps?.consultaDocumento?.value,
    steps?.consultaZona?.value,
  ];

  for (const fuente of fuentes) {
    if (!fuente) continue;
    
    if (fuente.status === "error") {
      return fuente;
    }
    
    if (Array.isArray(fuente)) return fuente;

    if (fuente.data && Array.isArray(fuente.data)) {
      return fuente.data;
    }
  }

  return [];
};

export default getConsultaData;
