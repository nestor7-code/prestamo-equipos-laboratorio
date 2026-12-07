import { useState, useEffect } from 'react'
import "./ListaEquipos.css"
import { collection, getDocs } from "firebase/firestore";
import { db } from '../../firebase/config.js';

const ListaEquipos = ({ equipoSeleccionado, onSeleccionar }) => {

    const [equipos, setEquipos] = useState([])
    const [cargando, setCargando] = useState(true)

    // Al cargar la página se consultan los documentos de la colección equipos
    useEffect(() => {
        const getEquipos = async () => {
            const querySnapshot = await getDocs(collection(db, "equipos"));
            const equiposArray = [];
            querySnapshot.forEach((doc) => {
                equiposArray.push({ id: doc.id, ...doc.data() });
            });
            setEquipos(equiposArray);
            setCargando(false);
        };
        getEquipos();
    }, [])

    return (
        <section id='listaEquipos'>
            <h2>EQUIPOS DEL LABORATORIO</h2>
            {
                cargando ?
                    <p>Cargando equipos...</p>
                    :
                    equipos.length > 0 ?
                        <table>
                            <thead>
                                <tr>
                                    <th>Nombre</th>
                                    <th>Categoría</th>
                                    <th>Estado</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    equipos.map((item) => (
                                        <tr key={item.id} className={equipoSeleccionado?.id === item.id ? 'seleccionado' : ''}>
                                            <td>{item.nombre}</td>
                                            <td>{item.categoria}</td>
                                            <td>
                                                <span className={item.estado === "Disponible" ? 'disponible' : 'ocupado'}>
                                                    {item.estado}
                                                </span>
                                            </td>
                                            <td>
                                                <button
                                                    onClick={() => onSeleccionar(item)}
                                                    disabled={item.estado !== "Disponible"}
                                                >
                                                    Seleccionar para préstamo
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                }
                            </tbody>
                        </table>
                        :
                        <p>No hay equipos registrados.</p>
            }
        </section>
    )
}

export default ListaEquipos
