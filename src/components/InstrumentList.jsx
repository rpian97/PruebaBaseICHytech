import React, { useState } from 'react';
import { useAppContext } from '../store/AppContext';
import DatasheetEditor from './DatasheetEditor';

const InstrumentList = () => {
    const { instruments, setInstruments, skids, mountingTypicals } = useAppContext();
    const [editingId, setEditingId] = useState(null);

    const updateInstrumentTypical = (id, mountingTypicalId) => {
        setInstruments(instruments.map(i => i.id === id ? { ...i, mountingTypicalId } : i));
    };

    const deleteInstrument = (id) => {
        setInstruments(instruments.filter(i => i.id !== id));
    };

    const addInstrument = () => {
        const newInst = {
            id: Date.now().toString(),
            tag: 'NUEVO-TAG',
            description: 'Sin descripción',
            servicio: '',
            ubicacion: '',
            onOffSkid: 'Off-skid',
            areaSkid: '',
            dimension: '',
            rating: '',
            proveedor: '',
            pidSheet: '',
            observaciones: '',
            signalId: '',
            datasheet: { range: '0-100', units: 'm3/h', accuracy: '0.5%' }
        };
        setInstruments([...instruments, newInst]);
    };

    if (editingId) {
        return <DatasheetEditor instrumentId={editingId} onBack={() => setEditingId(null)} />;
    }

    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <h3>Base de Datos de Instrumentos</h3>
                <button className="btn" onClick={addInstrument}>+ Añadir Instrumento</button>
            </div>
            <div style={{ overflowX: 'auto' }}>
                <table className="table" style={{ fontSize: '0.85rem' }}>
                    <thead>
                        <tr>
                            <th>Tag</th>
                            <th>Servicio</th>
                            <th>P&ID</th>
                            <th>Ubicación</th>
                            <th>On/Off Skid</th>
                            <th>Área / Skid</th>
                            <th>Dimensiones / Rating</th>
                            <th>Proveedor</th>
                            <th>Típico de Montaje</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {instruments.map(inst => (
                            <tr key={inst.id}>
                                <td style={{ fontWeight: 'bold' }}>{inst.tag}</td>
                                <td>{inst.servicio}</td>
                                <td>{inst.pidSheet}</td>
                                <td>{inst.ubicacion}</td>
                                <td>{inst.onOffSkid}</td>
                                <td>{inst.areaSkid}</td>
                                <td>{inst.dimension} {inst.rating ? `/ ${inst.rating}` : ''}</td>
                                <td>{inst.proveedor}</td>
                                <td>
                                    <select
                                        value={inst.mountingTypicalId || ''}
                                        onChange={(e) => updateInstrumentTypical(inst.id, e.target.value)}
                                        className="select-inline"
                                    >
                                        <option value="">Sin Típico</option>
                                        {mountingTypicals.map(t => (
                                            <option key={t.id} value={t.id}>{t.name}</option>
                                        ))}
                                    </select>
                                </td>
                                <td>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button className="btn btn-secondary" onClick={() => setEditingId(inst.id)}>Editar</button>
                                        <button className="btn btn-danger" onClick={() => deleteInstrument(inst.id)}>Borrar</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default InstrumentList;
