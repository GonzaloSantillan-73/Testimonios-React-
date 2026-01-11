import React from "react";
import "../hojas-de-estilo/Testimonios.css"

function Testimonios(props){
  return (
    <div className="contenedor">
      <div>
        <h3>{props.titulo}</h3>
        <img className="imagen" src={`/public/imagenes/${props.imagen}`} alt="Foto" />
      </div>
    </div>
    )
}

export default Testimonios