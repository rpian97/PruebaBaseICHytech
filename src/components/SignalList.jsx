import React from 'react';
import { useAppContext } from '../store/AppContext';

const SignalList = () => {
    const { signals, setSignals, instruments, cables } = useAppContext();

    const addSignal = () => {
        const newSignal = {
            id: Date.now().toString(),
            name: 'NUEVA_SEÑAL',
            type: 'AI',
            instrumentId: '',
            cableId: '',
            pidSheet: '',
            sistema: 'DCS',
            nivel: '4-20mA',
            rangoMin: '0',
            rangoMax: '100',
            unidades: '',
            alarmLL: '',
            alarmL: '',
            alarmH: '',
            alarmHH: '',
            observaciones: ''
        };
        setSignals([...signals, newSignal]);
    };

    const deleteSignal = (id) => {
        setSignals(signals.filter(s => s.id !== id));
    };

    const updateSignal = (id, field, value) => {
        setSignals(signals.map(s => s.id === id ? { ...s, [field]: value } : s));
    };

    const tinyInput = {
        background: 'var(--bg)',
        color: 'white',
        border: '1px solid var(--border)',
        padding: '0.2rem',
        width: '60px',
        fontSize: '0.8rem'
    };

    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <h3>Base de Datos de Señales</h3>
                <button className="btn" onClick={addSignal}>+ Añadir Señal</button>
            </div>
            <div style={{ overflowX: 'auto' }}>
                <table className="table" style={{ fontSize: '0.8rem' }}>
                    <thead>
                        <tr>
                            <th>Nombre</th>
                            <th>Tipo / Nivel</th>
                            <th>P&ID</th>
                            <th>Sistema</th>
                            <th>Rango (Min/Max/Un)</th>
                            <th>Alarmas (LL/L/H/HH)</th>
                            <th>Inst. / Cable</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {signals.map(sig => {
                            return (
                                <tr key={sig.id}>
                                    <td>
                                        <input
                                            style={{ ...tinyInput, width: '100px' }}
                                            value={sig.name}
                                            onChange={e => updateSignal(sig.id, 'name', e.target.value)}
                                        />
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', gap: '2px' }}>
                                            <select style={{ ...tinyInput, width: '45px' }} value={sig.type} onChange={e => updateSignal(sig.id, 'type', e.target.value)}>
                                                <option value="AI">AI</option><option value="AO">AO</option><option value="DI">DI</option><option value="DO">DO</option>
                                            </select>
                                            <input style={{ ...tinyInput, width: '70px' }} value={sig.nivel} onChange={e => updateSignal(sig.id, 'nivel', e.target.value)} />
                                        </div>
                                    </td>
                                    <td><input style={{ ...tinyInput, width: '70px' }} value={sig.pidSheet} onChange={e => updateSignal(sig.id, 'pidSheet', e.target.value)} /></td>
                                    <td><input style={{ ...tinyInput, width: '50px' }} value={sig.sistema} onChange={e => updateSignal(sig.id, 'sistema', e.target.value)} /></td>
                                    <td>
                                        <div style={{ display: 'flex', gap: '2px' }}>
                                            <input style={tinyInput} placeholder="Min" value={sig.rangoMin} onChange={e => updateSignal(sig.id, 'rangoMin', e.target.value)} />
                                            <input style={tinyInput} placeholder="Max" value={sig.rangoMax} onChange={e => updateSignal(sig.id, 'rangoMax', e.target.value)} />
                                            <input style={{ ...tinyInput, width: '40px' }} placeholder="Un" value={sig.unidades} onChange={e => updateSignal(sig.id, 'unidades', e.target.value)} />
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', gap: '2px' }}>
                                            <input style={tinyInput} placeholder="LL" value={sig.alarmLL} onChange={e => updateSignal(sig.id, 'alarmLL', e.target.value)} />
                                            <input style={tinyInput} placeholder="L" value={sig.alarmL} onChange={e => updateSignal(sig.id, 'alarmL', e.target.value)} />
                                            <input style={tinyInput} placeholder="H" value={sig.alarmH} onChange={e => updateSignal(sig.id, 'alarmH', e.target.value)} />
                                            <input style={tinyInput} placeholder="HH" value={sig.alarmHH} onChange={e => updateSignal(sig.id, 'alarmHH', e.target.value)} />
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                            <select style={{ ...tinyInput, width: '100px' }} value={sig.instrumentId} onChange={e => updateSignal(sig.id, 'instrumentId', e.target.value)}>
                                                <option value="">-- Inst --</option>
                                                {instruments.map(i => <option key={i.id} value={i.id}>{i.tag}</option>)}
                                            </select>
                                            <select style={{ ...tinyInput, width: '100px' }} value={sig.cableId || ''} onChange={e => updateSignal(sig.id, 'cableId', e.target.value)}>
                                                <option value="">-- Cable --</option>
                                                {cables.map(c => <option key={c.id} value={c.id}>{c.tag}</option>)}
                                            </select>
                                        </div>
                                    </td>
                                    <td>
                                        <button className="btn btn-danger" style={{ padding: '0.2rem 0.5rem' }} onClick={() => deleteSignal(sig.id)}>X</button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default SignalList;
