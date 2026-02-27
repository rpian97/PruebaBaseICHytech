import React, { useState } from 'react';
import { useAppContext } from '../store/AppContext';

const MountingTypicalList = () => {
    const { mountingTypicals, setMountingTypicals } = useAppContext();
    const [editingTypical, setEditingTypical] = useState(null);
    const [newMaterial, setNewMaterial] = useState({ itm: '', description: '', brand: '', model: '', quantity: 1, unit: 'u' });

    const addTypical = () => {
        const id = (mountingTypicals.length + 1).toString();
        setMountingTypicals([...mountingTypicals, { id, name: 'Nuevo Típico', materials: [] }]);
    };

    const updateTypicalName = (id, name) => {
        setMountingTypicals(mountingTypicals.map(t => t.id === id ? { ...t, name } : t));
    };

    const deleteTypical = (id) => {
        setMountingTypicals(mountingTypicals.filter(t => t.id !== id));
    };

    const addMaterial = (typicalId) => {
        setMountingTypicals(mountingTypicals.map(t => {
            if (t.id === typicalId) {
                return { ...t, materials: [...t.materials, { ...newMaterial, id: Date.now().toString() }] };
            }
            return t;
        }));
        setNewMaterial({ itm: '', description: '', brand: '', model: '', quantity: 1, unit: 'u' });
    };

    const removeMaterial = (typicalId, materialId) => {
        setMountingTypicals(mountingTypicals.map(t => {
            if (t.id === typicalId) {
                return { ...t, materials: t.materials.filter(m => m.id !== materialId) };
            }
            return t;
        }));
    };

    return (
        <div className="mounting-typicals">
            <div className="header-actions">
                <h2>Típicos de Montaje</h2>
                <button className="btn-primary" onClick={addTypical}>+ Nuevo Típico</button>
            </div>

            <div className="typical-grid">
                {mountingTypicals.map(typical => (
                    <div key={typical.id} className="card">
                        <div className="card-header">
                            <input
                                type="text"
                                value={typical.name}
                                onChange={(e) => updateTypicalName(typical.id, e.target.value)}
                                className="input-inline"
                            />
                            <button className="btn-danger btn-sm" onClick={() => deleteTypical(typical.id)}>Eliminar</button>
                        </div>

                        <table className="mt-table">
                            <thead>
                                <tr>
                                    <th>ITM</th>
                                    <th>Descripción</th>
                                    <th>Marca</th>
                                    <th>Cant</th>
                                    <th>Un</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {typical.materials.map((mat, idx) => (
                                    <tr key={idx}>
                                        <td>{mat.itm}</td>
                                        <td>{mat.description}</td>
                                        <td>{mat.brand}</td>
                                        <td>{mat.quantity}</td>
                                        <td>{mat.unit}</td>
                                        <td>
                                            <button className="btn-icon" onClick={() => removeMaterial(typical.id, mat.id)}>×</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div className="add-material-form">
                            <input placeholder="ITM" value={newMaterial.itm} onChange={e => setNewMaterial({ ...newMaterial, itm: e.target.value })} style={{ width: '40px' }} />
                            <input placeholder="Descripción" value={newMaterial.description} onChange={e => setNewMaterial({ ...newMaterial, description: e.target.value })} />
                            <input placeholder="Marca" value={newMaterial.brand} onChange={e => setNewMaterial({ ...newMaterial, brand: e.target.value })} />
                            <input type="number" value={newMaterial.quantity} onChange={e => setNewMaterial({ ...newMaterial, quantity: parseFloat(e.target.value) })} style={{ width: '50px' }} />
                            <input placeholder="Un" value={newMaterial.unit} onChange={e => setNewMaterial({ ...newMaterial, unit: e.target.value })} style={{ width: '40px' }} />
                            <button className="btn-sm" onClick={() => addMaterial(typical.id)}>Add</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MountingTypicalList;
