import React, { useState } from "react";

export default function Table () {
   const proyectos = [
  {id: 1, fecha: '02/09/22', nombre: 'app-clima', descripcion: 'Obtención del clima de diferentes países', lenguajes: 'HTML, CSS, JavaScript'},
  {id: 2, fecha: '03/08/23', nombre: 'formulario', descripcion: 'Formulario de login con validaciones', lenguajes: '.NET, CSS, HTML, JavaScript'},
  {id: 3, fecha: '15/02/24', nombre: 'gestor-tareas', descripcion: 'Aplicación para organizar tareas diarias', lenguajes: 'React, Node.js, CSS'},
  {id: 4, fecha: '12/10/23', nombre: 'api-libros', descripcion: 'API REST para gestionar libros y autores', lenguajes: 'Python, Flask, SQLAlchemy'},
  {id: 5, fecha: '20/11/22', nombre: 'portfolio', descripcion: 'Sitio web personal para mostrar proyectos', lenguajes: 'HTML, CSS, JavaScript'},
  {id: 6, fecha: '04/01/25', nombre: 'chat-online', descripcion: 'Chat en tiempo real con WebSocket', lenguajes: 'JavaScript, Node.js, Socket.io'},
  {id: 7, fecha: '09/07/24', nombre: 'sistema-ventas', descripcion: 'Sistema para gestión de ventas y stock', lenguajes: 'Java, MySQL, JSP'},
  {id: 8, fecha: '28/09/23', nombre: 'encuestas', descripcion: 'Plataforma para crear y responder encuestas', lenguajes: 'PHP, HTML, CSS, JavaScript'},
  {id: 9, fecha: '11/06/24', nombre: 'blog-tecnologia', descripcion: 'Blog con artículos de tecnología y programación', lenguajes: 'React, Firebase, CSS'},
  {id: 10, fecha: '19/12/22', nombre: 'agenda', descripcion: 'Agenda digital con recordatorios', lenguajes: 'Python, Tkinter'},
  {id: 11, fecha: '25/03/24', nombre: 'analizador-texto', descripcion: 'Herramienta que analiza textos y cuenta palabras', lenguajes: 'Python, HTML, CSS'},
  {id: 12, fecha: '01/09/24', nombre: 'app-notas', descripcion: 'Aplicación para tomar y guardar notas', lenguajes: 'Flutter, Dart'},
  {id: 13, fecha: '30/05/23', nombre: 'buscador-peliculas', descripcion: 'Buscador de películas con API pública', lenguajes: 'React, CSS, JavaScript'},
  {id: 14, fecha: '22/04/25', nombre: 'control-gastos', descripcion: 'App para registrar ingresos y gastos', lenguajes: 'Angular, TypeScript, Node.js'},
  {id: 15, fecha: '10/10/22', nombre: 'simulador-redes', descripcion: 'Simulador básico de conexiones de red', lenguajes: 'Python, Socket, Tkinter'},
  {id: 16, fecha: '07/03/23', nombre: 'sistema-alumnos', descripcion: 'Sistema CRUD para gestión de alumnos', lenguajes: 'Java, Spring Boot, MySQL'},
  {id: 17, fecha: '16/02/25', nombre: 'api-cliente-servidor', descripcion: 'Aplicación cliente/servidor con conexión TCP', lenguajes: 'Python, Socket'},
  {id: 18, fecha: '02/05/24', nombre: 'ecommerce-invitaciones', descripcion: 'E-commerce para crear y vender invitaciones digitales', lenguajes: 'Java, JSP, MySQL, CSS'},
  {id: 19, fecha: '21/08/23', nombre: 'simulador-colas', descripcion: 'Simulación de colas de atención de clientes', lenguajes: 'Python, NumPy'},
  {id: 20, fecha: '14/07/24', nombre: 'app-recetas', descripcion: 'Aplicación para buscar y guardar recetas de cocina', lenguajes: 'React, Firebase, CSS'}
];

// Estado para manejar los proyectos y la funcionalidad de la tabla
const [rows, setRows] = useState(proyectos);
const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
const [nuevoProyecto, setNuevoProyecto] = useState({ 
    nombre: "", 
    fecha: "", 
    descripcion: "", 
    lenguajes: "" 
});

// Función para eliminar un proyecto
const handleDelete = (id) => {
    setRows(rows.filter((item) => item.id !== id));
};

// Función para agregar un nuevo proyecto
const handleAdd = () => {
    if (nuevoProyecto.nombre && nuevoProyecto.fecha && nuevoProyecto.descripcion && nuevoProyecto.lenguajes) {
        const newRow = {
            id: Math.max(...rows.map(r => r.id)) + 1,
            nombre: nuevoProyecto.nombre,
            fecha: nuevoProyecto.fecha,
            descripcion: nuevoProyecto.descripcion,
            lenguajes: nuevoProyecto.lenguajes
        };
        setRows([...rows, newRow]);
        setNuevoProyecto({ nombre: "", fecha: "", descripcion: "", lenguajes: "" });
    }
};

// Función para ordenar la tabla
const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
        direction = 'desc';
    }
    setSortConfig({ key, direction });
    const sorted = [...rows].sort((a, b) => {
        if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
        if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
        return 0;
    });
    setRows(sorted);
};
return(
   <div>
        {/* Formulario para agregar nuevos proyectos */}
        <div style={{ marginBottom: '20px', padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }}>
            <h3>Agregar Nuevo Proyecto</h3>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <input
                    type="text"
                    placeholder="Nombre del proyecto"
                    value={nuevoProyecto.nombre}
                    onChange={(e) => setNuevoProyecto({...nuevoProyecto, nombre: e.target.value})}
                />
                <input
                    type="text"
                    placeholder="Fecha (dd/mm/aa)"
                    value={nuevoProyecto.fecha}
                    onChange={(e) => setNuevoProyecto({...nuevoProyecto, fecha: e.target.value})}
                />
                <input
                    type="text"
                    placeholder="Descripción"
                    value={nuevoProyecto.descripcion}
                    onChange={(e) => setNuevoProyecto({...nuevoProyecto, descripcion: e.target.value})}
                />
                <input
                    type="text"
                    placeholder="Lenguajes"
                    value={nuevoProyecto.lenguajes}
                    onChange={(e) => setNuevoProyecto({...nuevoProyecto, lenguajes: e.target.value})}
                />
                <button onClick={handleAdd}>Agregar Proyecto</button>
            </div>
        </div>

        {/* Tabla de proyectos */}
        <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ccc' }}>
            <thead>
                <tr style={{ backgroundColor: '#f5f5f5' }}>
                    <th onClick={() => handleSort('id')} style={{cursor: 'pointer', padding: '10px', border: '1px solid #ccc'}}>
                        ID {sortConfig.key === 'id' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                    </th>
                    <th onClick={() => handleSort('fecha')} style={{cursor: 'pointer', padding: '10px', border: '1px solid #ccc'}}>
                        Fecha {sortConfig.key === 'fecha' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                    </th>
                    <th onClick={() => handleSort('nombre')} style={{cursor: 'pointer', padding: '10px', border: '1px solid #ccc'}}>
                        Nombre {sortConfig.key === 'nombre' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                    </th>
                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Descripción</th>
                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Lenguajes</th>
                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Acciones</th>
                </tr>
            </thead>
            <tbody>
                {rows.map((item) => (
                    <tr key={item.id}>
                        <td style={{ padding: '8px', border: '1px solid #ccc' }}>{item.id}</td>
                        <td style={{ padding: '8px', border: '1px solid #ccc' }}>{item.fecha}</td>
                        <td style={{ padding: '8px', border: '1px solid #ccc' }}>{item.nombre}</td>
                        <td style={{ padding: '8px', border: '1px solid #ccc' }}>{item.descripcion}</td>
                        <td style={{ padding: '8px', border: '1px solid #ccc' }}>{item.lenguajes}</td>
                        <td style={{ padding: '8px', border: '1px solid #ccc' }}>
                            <button 
                                onClick={() => handleDelete(item.id)}
                                style={{ 
                                    backgroundColor: '#ff4444', 
                                    color: 'white', 
                                    border: 'none', 
                                    padding: '5px 10px', 
                                    borderRadius: '3px',
                                    cursor: 'pointer'
                                }}
                            >
                                Eliminar
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
    
)
    
}