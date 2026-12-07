import { useState } from 'react'
import "./App.css"
import ListaEquipos from './Components/ListaEquipos/ListaEquipos.jsx'
import FormularioPrestamo from './Components/FormularioPrestamo/FormularioPrestamo.jsx'

const App = () => {

  // Equipo que el estudiante selecciona en la lista (se comparte entre los dos componentes)
  const [equipoSeleccionado, setEquipoSeleccionado] = useState(null)

  return (
    <div id='app'>
      <header>
        <h1>Sistema de Préstamo Rápido de Equipos de Laboratorio</h1>
        <p>Consulta los equipos disponibles y registra tu solicitud de préstamo</p>
      </header>
      <main>
        <ListaEquipos
          equipoSeleccionado={equipoSeleccionado}
          onSeleccionar={setEquipoSeleccionado}
        />
        <FormularioPrestamo
          equipo={equipoSeleccionado}
          onPrestamoGuardado={() => setEquipoSeleccionado(null)}
        />
      </main>
    </div>
  )
}

export default App
