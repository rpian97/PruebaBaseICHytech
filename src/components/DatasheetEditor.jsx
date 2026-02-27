import React, { useState, useEffect } from 'react';
import { useAppContext } from '../store/AppContext';

const DatasheetEditor = ({ instrumentId, onBack }) => {
    const { instruments, setInstruments, skids } = useAppContext();
    const [data, setData] = useState(null);

    useEffect(() => {
        const inst = instruments.find(i => i.id === instrumentId);
        if (inst) setData({ ...inst });
    }, [instrumentId, instruments]);

    const handleSave = () => {
        setInstruments(instruments.map(i => i.id === instrumentId ? data : i));
        onBack();
    };

    if (!data) return <div>Cargando...</div>;

    const inputStyle = {
        width: '100%',
        padding: '0.5rem',
        background: 'var(--bg)',
        color: 'white',
        border: '1px solid var(--border)',
        borderRadius: '0.25rem',
        marginTop: '0.25rem'
    };

    const labelStyle = { display: 'block', color: 'var(--text-muted)', fontSize: '0.85rem' };

    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', alignItems: 'center' }}>
                <h2>Configuración de Instrumento: {data.tag}</h2>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn btn-secondary" onClick={onBack}>Volver</button>
                    <button className="btn" onClick={handleSave}>Guardar Todo</button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                <div>
                    <label style={labelStyle}>Tag</label>
                    <input style={inputStyle} value={data.tag} onChange={e => setData({ ...data, tag: e.target.value })} />
                </div>
                <div>
                    <label style={labelStyle}>Servicio / Función</label>
                    <input style={inputStyle} value={data.servicio || ''} onChange={e => setData({ ...data, servicio: e.target.value })} />
                </div>
                <div>
                    <label style={labelStyle}>Ubicación / Línea</label>
                    <input style={inputStyle} value={data.ubicacion || ''} onChange={e => setData({ ...data, ubicacion: e.target.value })} />
                </div>
                <div>
                    <label style={labelStyle}>Hoja de P&ID</label>
                    <input style={inputStyle} value={data.pidSheet || ''} onChange={e => setData({ ...data, pidSheet: e.target.value })} />
                </div>
                <div>
                    <label style={labelStyle}>On-skid / Off-skid</label>
                    <select style={inputStyle} value={data.onOffSkid} onChange={e => setData({ ...data, onOffSkid: e.target.value })}>
                        <option value="On-skid">On-skid</option>
                        <option value="Off-skid">Off-skid</option>
                    </select>
                </div>
                <div>
                    <label style={labelStyle}>Área de Planta / Skid</label>
                    <input style={inputStyle} value={data.areaSkid || ''} onChange={e => setData({ ...data, areaSkid: e.target.value })} />
                </div>
                <div>
                    <label style={labelStyle}>Dimensión (e.g. 2", 6")</label>
                    <input style={inputStyle} value={data.dimension || ''} onChange={e => setData({ ...data, dimension: e.target.value })} />
                </div>
                <div>
                    <label style={labelStyle}>Rating (e.g. 600#)</label>
                    <input style={inputStyle} value={data.rating || ''} onChange={e => setData({ ...data, rating: e.target.value })} />
                </div>
                <div>
                    <label style={labelStyle}>Proveedor / Provisión</label>
                    <input style={inputStyle} value={data.proveedor || ''} onChange={e => setData({ ...data, proveedor: e.target.value })} />
                </div>
            </div>

            <div style={{ marginBottom: '2rem' }}>
                <label style={labelStyle}>Observaciones</label>
                <textarea
                    style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }}
                    value={data.observaciones || ''}
                    onChange={e => setData({ ...data, observaciones: e.target.value })}
                />
            </div>

            <h3>Parámetros Técinicos de Medición</h3>
            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '0.5rem', marginBottom: '2rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                    {Object.entries(data.datasheet).map(([key, value]) => (
                        <div key={key}>
                            <label style={{ ...labelStyle, textTransform: 'capitalize' }}>{key}</label>
                            <input
                                style={inputStyle}
                                value={value}
                                onChange={e => setData({
                                    ...data,
                                    datasheet: { ...data.datasheet, [key]: e.target.value }
                                })}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DatasheetEditor;
