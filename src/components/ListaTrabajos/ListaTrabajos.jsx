import { useEffect, useState } from 'react';
import Trabajo from '../Trabajo/Trabajo';
import {db} from '../../firebase/config';
import { collection, getDocs } from "firebase/firestore";




const ListaTrabajos = () => {

    //estado del componente
    const [trabajos, setTrabajos] = useState([]);

    //efecto para obtener los trabajos de Firestore
    useEffect(() => {
        const trabajosCollection = collection(db, 'Proyectos');
        getDocs(trabajosCollection)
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

    }, []);

    return (
        <div className='lista-trabajos'>
            <h1 className="mt-2 text-3xl font-medium tracking-tight text-gray-950 dark:text-white">Mis Proyectos</h1>
            <ul>
                {trabajos.map(trabajo => (
                    <li key={trabajo.id}>
                        <Trabajo {...trabajo} />
                    </li>
                ))}
            </ul>
        </div>
    );

};

export default ListaTrabajos;