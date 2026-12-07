import "./FormularioPrestamo.css"
import { collection, addDoc } from "firebase/firestore";
import { db } from '../../firebase/config.js';

const FormularioPrestamo = ({ equipo, onPrestamoGuardado }) => {

    const handleSubmit = (e) => {
        e.preventDefault()
        const nombreEstudiante = e.target.nombreEstudiante.value
        const codigoEstudiante = e.target.codigoEstudiante.value
        const fecha = new Date().toLocaleString("es-CO")

        const setDataToFirebase = async () => {
            const docRef = await addDoc(collection(db, "prestamos"), {
                equipoId: equipo.id,
                equipoNombre: equipo.nombre,
                nombreEstudiante: nombreEstudiante,
                codigoEstudiante: codigoEstudiante,
                fecha: fecha
            });
            console.log("Préstamo guardado con ID: ", docRef.id);
            alert(`Préstamo registrado con éxito.\n\nEquipo: ${equipo.nombre}\nEstudiante: ${nombreEstudiante} (${codigoEstudiante})\nFecha: ${fecha}`)
            e.target.reset()
            onPrestamoGuardado()
        }
        setDataToFirebase();
    }

    return (
        <section id='formularioPrestamo'>
            <h2>SOLICITUD DE PRÉSTAMO</h2>
            {
                equipo != null ?
                    <form onSubmit={handleSubmit}>
                        <div id='equipoSeleccionado'>
                            <p>Equipo seleccionado:</p>
                            <h3>{equipo.nombre}</h3>
                            <p>Categoría: {equipo.categoria}</p>
                        </div>
                        <input type="text" id="nombreEstudiante" placeholder='Nombre del estudiante' required />
                        <input type="text" id="codigoEstudiante" placeholder='Código del estudiante' required />
                        <button type='submit'>Registrar préstamo</button>
                    </form>
                    :
                    <p id='vacio'>Selecciona un equipo de la lista para solicitar el préstamo.</p>
            }
        </section>
    )
}

export default FormularioPrestamo
