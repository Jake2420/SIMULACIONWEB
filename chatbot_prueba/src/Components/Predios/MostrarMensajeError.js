const MostrarError = ({ steps }) => {
  const data = steps?.consultaVia?.value;
  if (!data) return null;
  
  return (
    <div>
      <p>Los datos son insuficiente para procesar la búsqueda solicitada</p>
    </div>
  );
};

export default MostrarError;