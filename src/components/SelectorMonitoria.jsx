import { useState, useEffect } from 'react';
import { collection, getDocs } from "firebase/firestore";
import { db } from '../Firebase/config.js';

const SelectorMonitoria = ({ onSeleccionarMateria, materiaSeleccionada }) => {
    const [materias, setMaterias] = useState([]);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const getMaterias = async () => {
            const querySnapshot = await getDocs(collection(db, "materias"));
            const listaMaterias = [];
            querySnapshot.forEach((doc) => {
                listaMaterias.push({ id: doc.id, ...doc.data() });
            });
            setMaterias(listaMaterias);
            setCargando(false);
        };
        getMaterias();
    }, []);

    const handleChange = (e) => {
        const idSeleccionado = e.target.value;
        const materiaEncontrada = materias.find((m) => m.id === idSeleccionado) || null;
        onSeleccionarMateria(materiaEncontrada);
    };

    return (
        <section className="card">
            <h2>1. Seleccionar Monitoría</h2>
            {cargando ? (
                <p className="empty-state">Cargando materias disponibles...</p>
            ) : materias.length > 0 ? (
                <div>
                    <div className="form-group">
                        <label htmlFor="select-materia">Asignatura y Monitor a cargo</label>
                        <select
                            id="select-materia"
                            value={materiaSeleccionada ? materiaSeleccionada.id : ""}
                            onChange={handleChange}
                        >
                            <option value="">-- Seleccione una monitoría --</option>
                            {materias.map((item) => (
                                <option key={item.id} value={item.id}>
                                    {item.asignatura} — Monitor: {item.monitor} (Salón: {item.salon})
                                </option>
                            ))}
                        </select>
                    </div>

                    {materiaSeleccionada && (
                        <div className="info-box">
                            <p><strong>Asignatura:</strong> {materiaSeleccionada.asignatura}</p>
                            <p><strong>Monitor:</strong> {materiaSeleccionada.monitor}</p>
                            <p><strong>Salón:</strong> {materiaSeleccionada.salon}</p>
                        </div>
                    )}
                </div>
            ) : (
                <p className="empty-state">No hay monitorías registradas en la colección "materias".</p>
            )}
        </section>
    );
};

export default SelectorMonitoria;