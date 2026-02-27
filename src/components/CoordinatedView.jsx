import React from 'react';
import { useAppContext } from '../store/AppContext';

const CoordinatedView = () => {
    const { instruments, signals, cables, junctionBoxes, panels } = useAppContext();

    // Enfoque: Una tabla de Señales como eje central, vinculando Inst y Cables
    return (
        <div className="card">
            <h3 style={{ marginBottom: '1.5rem' }}>Listado Maestro de Coordinación (P&ID - Inst - Sig - Cab)</h3>
            <div style={{ overflowX: 'auto' }}>
                <table className="table" style={{ fontSize: '0.85rem' }}>
                    <thead style={{ background: 'rgba(56, 189, 248, 0.05)' }}>
                        <tr>
                            <th colSpan="3" style={{ textAlign: 'center', borderRight: '1px solid var(--border)' }}>P&ID / Instrumento</th>
                            <th colSpan="3" style={{ textAlign: 'center', borderRight: '1px solid var(--border)' }}>Señal / Sistema</th>
                            <th colSpan="3" style={{ textAlign: 'center' }}>Canalización / Cable / Destino</th>
                        </tr>
                        <tr>
                            <th>P&ID</th>
                            <th>Tag Inst.</th>
                            <th style={{ borderRight: '1px solid var(--border)' }}>Servicio / Ubic.</th>
                            <th>Nombre Señal</th>
                            <th>Nivel / Rango</th>
                            <th style={{ borderRight: '1px solid var(--border)' }}>Sistema</th>
                            <th>Tag Cable</th>
                            <th>Ruta (From -> To)</th>
                            <th>Long. / Armado</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* 1. Instrumentos con Señales */}
                        {instruments.map(inst => {
                            const instSignals = signals.filter(s => s.instrumentId === inst.id);

                            if (instSignals.length === 0) {
                                return (
                                    <tr key={`inst-${inst.id}`} style={{ background: 'rgba(255,255,255,0.02)' }}>
                                        <td>{inst.pidSheet}</td>
                                        <td style={{ fontWeight: 'bold' }}>{inst.tag}</td>
                                        <td style={{ borderRight: '1px solid var(--border)' }}>
                                            <div style={{ fontSize: '0.75rem' }}>{inst.servicio}</div>
                                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{inst.ubicacion}</div>
                                        </td>
                                        <td colSpan="3" style={{ textAlign: 'center', color: 'var(--text-muted)', fontStyle: 'italic', borderRight: '1px solid var(--border)' }}>Sin señales asociadas</td>
                                        <td colSpan="3" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>-</td>
                                    </tr>
                                );
                            }

                            return instSignals.map((sig, idx) => {
                                const cable = cables.find(c => c.id === sig.cableId);
                                return (
                                    <tr key={`sig-${sig.id}`}>
                                        {idx === 0 && (
                                            <>
                                                <td rowSpan={instSignals.length}>{inst.pidSheet}</td>
                                                <td rowSpan={instSignals.length} style={{ fontWeight: 'bold' }}>{inst.tag}</td>
                                                <td rowSpan={instSignals.length} style={{ borderRight: '1px solid var(--border)' }}>
                                                    <div style={{ fontSize: '0.75rem' }}>{inst.servicio}</div>
                                                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{inst.ubicacion}</div>
                                                </td>
                                            </>
                                        )}
                                        <td>{sig.name}</td>
                                        <td>{sig.nivel} ({sig.rangoMin}-{sig.rangoMax}{sig.unidades})</td>
                                        <td style={{ borderRight: '1px solid var(--border)' }}>{sig.sistema}</td>
                                        <td>{cable?.tag || '-'}</td>
                                        <td>{cable ? `${cable.from} -> ${cable.to}` : '-'}</td>
                                        <td>{cable ? `${cable.longitud} (${cable.armado === 'Sí' ? 'Arm' : 'NA'})` : '-'}</td>
                                    </tr>
                                );
                            });
                        })}

                        {/* 2. Señales huérfanas (sin instrumento) */}
                        {signals.filter(s => !s.instrumentId).map(sig => {
                            const cable = cables.find(c => c.id === sig.cableId);
                            return (
                                <tr key={`orphan-sig-${sig.id}`} style={{ borderLeft: '4px solid var(--danger)' }}>
                                    <td colSpan="3" style={{ textAlign: 'center', color: 'var(--danger)', fontStyle: 'italic', borderRight: '1px solid var(--border)' }}>SEÑAL SIN INSTRUMENTO</td>
                                    <td>{sig.name}</td>
                                    <td>{sig.nivel}</td>
                                    <td style={{ borderRight: '1px solid var(--border)' }}>{sig.sistema}</td>
                                    <td>{cable?.tag || '-'}</td>
                                    <td>{cable?.from} -> {cable?.to}</td>
                                    <td>{cable?.longitud}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
            <div style={{ marginTop: '1rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                * Las señales sin instrumento están marcadas en rojo a la izquierda.
            </div>
        </div>
    );
};

export default CoordinatedView;
