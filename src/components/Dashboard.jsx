import React from 'react';
import { useAppContext } from '../store/AppContext';

const Dashboard = () => {
    const { instruments, signals, cables, junctionBoxes, panels, skids } = useAppContext();

    const stats = [
        { label: 'Instrumentos', value: instruments.length, color: 'var(--accent)' },
        { label: 'Señales', value: signals.length, color: 'var(--success)' },
        { label: 'Cables', value: cables.length, color: 'var(--primary)' },
        { label: 'Cajas (JB)', value: junctionBoxes.length, color: 'var(--accent)' },
        { label: 'Paneles', value: panels.length, color: 'var(--secondary)' },
        { label: 'Skids', value: skids.length, color: 'var(--success)' },
    ];

    return (
        <div className="dashboard">
            <h2 style={{ marginBottom: '2rem' }}>Resumen General del Proyecto</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1.5rem' }}>
                {stats.map(stat => (
                    <div key={stat.label} className="card" style={{ textAlign: 'center', borderTop: `4px solid ${stat.color}` }}>
                        <h3 style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>{stat.label}</h3>
                        <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: stat.color }}>{stat.value}</div>
                    </div>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '2rem' }}>
                <div className="card">
                    <h3>Estado de Integración</h3>
                    <ul style={{ listStyle: 'none', padding: 0, color: 'var(--text-muted)', lineHeight: '2' }}>
                        <li>✅ Instrumentos con señal: {instruments.filter(i => signals.some(s => s.instrumentId === i.id)).length}</li>
                        <li>⚠️ Señales huérfanas: {signals.filter(s => !s.instrumentId).length}</li>
                        <li>🔌 Cables canalizados: {cables.length}</li>
                    </ul>
                </div>
                <div className="card">
                    <h3>Información del Sistema</h3>
                    <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', fontSize: '0.9rem' }}>
                        Sistema de gestión técnica para ingeniería de instrumentación.
                        Permite la trazabilidad completa desde el P&ID hasta el panel de control,
                        incluyendo elementos intermedios como Skids y JBs.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
