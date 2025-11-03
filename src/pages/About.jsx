import React from "react";
import './About.css';
const About = () =>{

    return(

        <div>
            <h1>Mis Servicios</h1>
            <div className="cards">
                <div className="card">
                    <h2>Desarrollo Web</h2>
                    <p>Creación de sitios web responsivos y atractivos utilizando las últimas tecnologías.</p>
                </div>
                <div className="card">
                    <h2>Desarrollo de App Móviles</h2>
                    <p>Diseño y desarrollo de aplicaciones móviles para iOS y Android.</p>
                </div>
                <div className="card">
                    <h2>Diseño Web</h2>
                    <p>Servicios de diseño web para mejorar la experiencia del usuario y la estética de tu sitio.</p>
                </div>

            </div>
        </div>
    )
}

export default About;