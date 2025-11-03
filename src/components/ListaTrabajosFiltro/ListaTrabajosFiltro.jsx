import { useEffect, useState, useRef } from 'react';
import Trabajo from '../Trabajo/Trabajo';
import {db} from '../../firebase/config';
import { collection, getDocs, query, where, orderBy } from "firebase/firestore";
import './ListaTrabajosFiltro.css'; // Crear este archivo CSS

 

const ListaTrabajosFiltro = () => {

    //estado del componente
    const [trabajos, setTrabajos] = useState([]);
    const [filtro, setFiltro] = useState('Todas');

    //no parte del estado
    const tecnologias = useRef([]);

    //inicializo tecnologias
    if (trabajos.length && !tecnologias.current.length) {
        tecnologias.current = trabajos.map(trabajo => trabajo.tecnologias.map(tec => tec.trim())).flat();
        //quito duplicados
        tecnologias.current = [...new Set(tecnologias.current)]; 
        //ordeno alfabeticamente sin tener en cuenta mayusculas/minusculas
        tecnologias.current.sort( (a, b) => a.localeCompare(b, 'es', {'sensitivity': 'base'}) );
        tecnologias.current.unshift('Todas');
        //console.log(tecnologias.current);   
    }

    //efecto para obtener los trabajos de Firestore
    useEffect(() => {
        const trabajosCollection = collection(db, 'Proyectos');
        const queryConFiltro = query(trabajosCollection, where('tecnologias', 'array-contains', filtro), orderBy('año', 'desc'));
        getDocs((filtro == 'Todas')? trabajosCollection : queryConFiltro)
            .then((respuesta) => {
                const trabajos = respuesta.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setTrabajos(trabajos);
            })
            .catch((error) => {
                console.error("Error fetching trabajos: ", error);
            });

    }, [filtro]);

    return (
        <div className="lista-trabajos">
            <h1 className="titulo">Mis Proyectos</h1>
            <hr />
            <div className="lista-filtros">
                {tecnologias.current && tecnologias.current.map((tec) => (
                    <button 
                        key={tec} 
                        onClick={() => setFiltro(tec)} 
                        className={`filtro-btn ${filtro === tec ? 'active' : ''}`}
                    >
                        {tec}
                    </button>
                ))}
            </div>
            <hr />

            <ul className="trabajos-lista">
                {trabajos.map(trabajo => (
                    <li key={trabajo.id}>
                        <Trabajo {...trabajo} />
                    </li>
                ))}
            </ul>
        </div>
    );

};

export default ListaTrabajosFiltro;