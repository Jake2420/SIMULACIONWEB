const MostrarErrorDoc = ({ steps }) => {
    const data = steps?.consultaDocumento?.value;
    if (!data) return null;
  
  return (
    <div>
      <p>Los datos son insuficiente para procesar la búsqueda solicitada</p>
    </div>
  );
};

export default MostrarErrorDoc;