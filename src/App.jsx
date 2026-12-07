import { useState } from 'react';
import './App.css';
import SelectorMonitoria from './components/SelectorMonitoria';
import RegistroAsistencia from './components/RegistroAsistencia';

function App() {
  const [materiaSeleccionada, setMateriaSeleccionada] = useState(null);

  return (
    <>
      <header className="app-header">
        <h1>CONTROL DE ASISTENCIA A MONITORÍAS ACADÉMICAS</h1>
        <p>Sistema de registro y seguimiento de estudiantes por asignatura</p>
      </header>

      <main className="app-container">
        <SelectorMonitoria
          materiaSeleccionada={materiaSeleccionada}
          onSeleccionarMateria={setMateriaSeleccionada}
        />

        <RegistroAsistencia
          materiaSeleccionada={materiaSeleccionada}
        />
      </main>
    </>
  );
}

export default App;