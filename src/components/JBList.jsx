import React from 'react';
import { useAppContext } from '../store/AppContext';

const JBList = () => {
    const { junctionBoxes, setJunctionBoxes } = useAppContext();

    const addJB = () => {
        const newJB = {
            id: Date.now().toString(),
            tag: 'NUEVA-JB',
            areaSkid: '',
            incomingCables: [],
            outgoingCables: [],
            datasheet: { size: '', material: '', glands: '' }
        };
        setJunctionBoxes([...junctionBoxes, newJB]);
    };

    const deleteJB = (id) => {
        setJunctionBoxes(junctionBoxes.filter(jb => jb.id !== id));
    };

    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <h3>Cajas de Conexión (Junction Boxes)</h3>
                <button className="btn" onClick={addJB}>+ Añadir JB</button>
            </div>
            <table className="table">
                <thead>
                    <tr>
                        <th>Tag</th>
                        <th>Área / Skid</th>
                        <th>Cables</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {junctionBoxes.map(jb => (
                        <tr key={jb.id}>
                            <td>{jb.tag}</td>
                            <td>{jb.areaSkid}</td>
                            <td>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                    In: {jb.incomingCables.length} | Out: {jb.outgoingCables.length}
                                </span>
                            </td>
                            <td>
                                <button className="btn btn-secondary" style={{ marginRight: '0.5rem' }}>Ver Hoja de Datos</button>
                                <button className="btn btn-danger" onClick={() => deleteJB(jb.id)}>Borrar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default JBList;
