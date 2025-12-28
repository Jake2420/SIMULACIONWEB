import ReactDOM from "react-dom";

const MostrarDetalleDocu = ({ item, onClose }) => {
  if (!item) return null;
  console.log(item);
  return ReactDOM.createPortal(
    <>
      <div className="modal fade show d-block" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">

            <div className="modal-header">
              <h5 className="modal-title">Detalle del Predio</h5>
              <button className="btn-close" onClick={onClose} />
            </div>

            <div className="modal-body">
              <p><b>Código Lote:</b> {item.codigoLote}</p>
              <p><b>Unidad Administrativa:</b> {item.codigoUnidadAdministrativa}</p>
              <p><b>Dirección:</b> {item.direccion}</p>
              <p><b>Propietario:</b> {item.nombrePropietario}</p>
              <p><b>Tipo de Documento:</b> {item.tipoDocPropietario}</p>
              <p><b>Documento:</b> {item.numeroDocPropietario}</p>

              <a
                className="btn btn-primary"
                href={`data:application/pdf;base64,${item.pdf}`}
                download
              >
                Descarga la ficha Catastral
              </a>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={onClose}>
                Cerrar
              </button>
            </div>

          </div>
        </div>
      </div>

      <div className="modal-backdrop fade show"></div>
    </>,
    document.getElementById("modal-root")
  );
};

export default MostrarDetalleDocu;

