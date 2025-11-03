import React from 'react';
import './Trabajo.css';

const Trabajo = ({
    imagenUrl,
    titulo,
    tecnologias,
    año,
    descripcion,
    url,
    repositorio
}) => {
    return (
        <div className="trabajo-card">
  <div className="trabajo-imagen-container">
    <img className="trabajo-imagen" src={`/trabajos/${imagenUrl}`} alt={titulo} />
    <div className="trabajo-botones">
      {url && <a href={url}><button className="btn-proyecto">Demo</button></a>}
      {repositorio && <a href={repositorio}><button className="btn-repositorio">Repo</button></a>}
    </div>
  </div>

  <div className="trabajo-contenido">
    <h3 className="trabajo-titulo">{titulo}</h3>
    <p className="trabajo-año">Año: {año}</p>
    <p className="trabajo-descripcion">{descripcion}</p>

    <div className="tecnologias-container">
      {tecnologias.map((tec) => (
        <div key={tec} className="tecnologia-tag">{tec}</div>
      ))}
    </div>
  </div>
</div>

    );
};

export default Trabajo;