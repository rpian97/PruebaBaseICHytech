import React from 'react';
import { useAppContext } from '../store/AppContext';

const CableList = () => {
    const { cables, setCables } = useAppContext();

    const addCable = () => {
        const newCable = {
            id: Date.now().toString(),
            tag: 'C-000',
            sistema: 'DCS',
            from: 'Inst',
            to: 'PLC',
            formacion: '1Px1.5mm2',
            longitud: '',
            armado: 'No',
            asocSignals: []
        };
        setCables([...cables, newCable]);
    };

    const updateCable = (id, field, value) => {
        setCables(cables.map(c => c.id === id ? { ...c, [field]: value } : c));
    };

    const deleteCable = (id) => {
        setCables(cables.filter(c => c.id !== id));
    };

    const tinyInput = {
        background: 'var(--bg)',
        color: 'white',
        border: '1px solid var(--border)',
        padding: '0.3rem',
        width: '100%',
        fontSize: '0.85rem'
    };

    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <h3>Base de Datos de Cables</h3>
                <button className="btn" onClick={addCable}>+ Añadir Cable</button>
            </div>
            <div style={{ overflowX: 'auto' }}>
                <table className="table">
                    <thead>
                        <tr>
                            <th>Tag</th>
                            <th>Sistema</th>
                            <th>Formación / Tipo</th>
                            <th>Longitud / Armadura</th>
                            <th>Ruta (Desde -> Hasta)</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cables.map(cable => (
                            <tr key={cable.id}>
                                <td><input style={tinyInput} value={cable.tag} onChange={e => updateCable(cable.id, 'tag', e.target.value)} /></td>
                                <td><input style={tinyInput} value={cable.sistema || ''} onChange={e => updateCable(cable.id, 'sistema', e.target.value)} /></td>
                                <td><input style={tinyInput} value={cable.formacion || ''} onChange={e => updateCable(cable.id, 'formacion', e.target.value)} /></td>
                                <td>
                                    <div style={{ display: 'flex', gap: '5px' }}>
                                        <input style={{ ...tinyInput, width: '60px' }} placeholder="mts" value={cable.longitud} onChange={e => updateCable(cable.id, 'longitud', e.target.value)} />
                                        <select style={{ ...tinyInput, width: '60px' }} value={cable.armado} onChange={e => updateCable(cable.id, 'armado', e.target.value)}>
                                            <option value="Sí">Sí</option><option value="No">No</option>
                                        </select>
                                    </div>
                                </td>
                                <td>
                                    <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
                                        <input style={tinyInput} value={cable.from} onChange={e => updateCable(cable.id, 'from', e.target.value)} />
                                        <span>-></span>
                                        <input style={tinyInput} value={cable.to} onChange={e => updateCable(cable.id, 'to', e.target.value)} />
                                    </div>
                                </td>
                                <td>
                                    <button className="btn btn-danger" onClick={() => deleteCable(cable.id)}>Borrar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CableList;
