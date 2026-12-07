import { useState, useEffect } from 'react';
import {
    collection,
    addDoc,
    getDocs,
    query,
    where,
    updateDoc,
    deleteDoc,
    doc
} from "firebase/firestore";
import { db } from '../Firebase/config.js';

const RegistroAsistencia = ({ materiaSeleccionada }) => {
    const [estudiante, setEstudiante] = useState("");
    const [semestre, setSemestre] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [asistencias, setAsistencias] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const getAsistencias = async () => {
        if (!materiaSeleccionada) {
            setAsistencias([]);
            return;
        }

        const q = query(
            collection(db, "asistencias"),
            where("asignatura", "==", materiaSeleccionada.asignatura)
        );

        const querySnapshot = await getDocs(q);
        const listaAsistencias = [];
        querySnapshot.forEach((docItem) => {
            listaAsistencias.push({ id: docItem.id, ...docItem.data() });
        });
        setAsistencias(listaAsistencias);
    };

    useEffect(() => {
        setMensaje("");
        setEditingId(null);
        setEstudiante("");
        setSemestre("");
        getAsistencias();
    }, [materiaSeleccionada]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!materiaSeleccionada) {
            alert("Por favor, selecciona primero una monitoría.");
            return;
        }

        if (editingId) {
            const docRef = doc(db, "asistencias", editingId);
            await updateDoc(docRef, {
                estudiante: estudiante,
                semestre: Number(semestre)
            });

            setMensaje(`Asistencia actualizada correctamente para ${estudiante}.`);
            setEditingId(null);
        } else {
            const fechaActual = new Date().toLocaleString();

            await addDoc(collection(db, "asistencias"), {
                asignatura: materiaSeleccionada.asignatura,
                monitor: materiaSeleccionada.monitor,
                estudiante: estudiante,
                semestre: Number(semestre),
                fechaRegistro: fechaActual
            });

            setMensaje(`Asistencia registrada correctamente para ${estudiante}.`);
        }

        setEstudiante("");
        setSemestre("");
        getAsistencias();
    };

    const handleEdit = (item) => {
        setEditingId(item.id);
        setEstudiante(item.estudiante);
        setSemestre(item.semestre);
        setMensaje("");
    };

    const handleCancelEdit = () => {
        setEditingId(null);
        setEstudiante("");
        setSemestre("");
    };

    const handleDelete = async (id) => {
        await deleteDoc(doc(db, "asistencias", id));
        setAsistencias(asistencias.filter((item) => item.id !== id));

        if (editingId === id) {
            handleCancelEdit();
        }
        setMensaje("Registro eliminado correctamente.");
    };

    return (
        <section className="card">
            <h2>{editingId ? "2. Editar Asistencia" : "2. Registro de Asistencia"}</h2>
            {!materiaSeleccionada ? (
                <p className="empty-state">Selecciona una asignatura arriba para habilitar el registro y ver los asistentes.</p>
            ) : (
                <>
                    <form onSubmit={handleSubmit}>
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="estudiante">Nombre completo del estudiante</label>
                                <input
                                    type="text"
                                    id="estudiante"
                                    placeholder="Ej. Juan Camilo Torres"
                                    value={estudiante}
                                    onChange={(e) => setEstudiante(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="semestre">Semestre</label>
                                <input
                                    type="number"
                                    id="semestre"
                                    min="1"
                                    max="12"
                                    placeholder="Ej. 4"
                                    value={semestre}
                                    onChange={(e) => setSemestre(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <button type="submit" className="btn btn-primary">
                                {editingId ? "Actualizar asistencia" : "Registrar asistencia"}
                            </button>

                            {editingId && (
                                <button type="button" className="btn btn-secondary" onClick={handleCancelEdit}>
                                    Cancelar
                                </button>
                            )}
                        </div>
                    </form>

                    {mensaje && <div className="alert-success">{mensaje}</div>}

                    <h3>3. Estudiantes Asistentes ({materiaSeleccionada.asignatura})</h3>
                    {asistencias.length > 0 ? (
                        <div className="table-container">
                            <table className="styled-table">
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Estudiante</th>
                                        <th>Semestre</th>
                                        <th>Asignatura</th>
                                        <th>Monitor</th>
                                        <th>Fecha de Registro</th>
                                        <th>Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {asistencias.map((item, index) => (
                                        <tr key={item.id}>
                                            <td>{index + 1}</td>
                                            <td><strong>{item.estudiante}</strong></td>
                                            <td><span className="badge-semestre">{item.semestre}° Sem.</span></td>
                                            <td>{item.asignatura}</td>
                                            <td>{item.monitor}</td>
                                            <td>{item.fechaRegistro}</td>
                                            <td>
                                                <button type="button" className="btn btn-edit" onClick={() => handleEdit(item)}>
                                                    Editar
                                                </button>
                                                <button type="button" className="btn btn-delete" onClick={() => handleDelete(item.id)}>
                                                    Eliminar
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p className="empty-state">Aún no hay estudiantes registrados para esta monitoría.</p>
                    )}
                </>
            )}
        </section>
    );
};

export default RegistroAsistencia;