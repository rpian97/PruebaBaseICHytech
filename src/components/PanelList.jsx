import React from 'react';
import { useAppContext } from '../store/AppContext';

const PanelList = () => {
    const { panels, setPanels } = useAppContext();

    const addPanel = () => {
        const newPanel = {
            id: Date.now().toString(),
            tag: 'NUEVO_PANEL',
            sistema: 'DCS',
            ubicacion: '',
            linkedCables: []
        };
        setPanels([...panels, newPanel]);
    };

    const deletePanel = (id) => {
        setPanels(panels.filter(p => p.id !== id));
    };

    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <h3>Listado de Paneles</h3>
                <button className="btn" onClick={addPanel}>+ Añadir Panel</button>
            </div>
            <table className="table">
                <thead>
                    <tr>
                        <th>Tag</th>
                        <th>Sistema</th>
                        <th>Ubicación</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {panels.map(p => (
                        <tr key={p.id}>
                            <td>{p.tag}</td>
                            <td>{p.sistema}</td>
                            <td>{p.ubicacion}</td>
                            <td>
                                <button className="btn btn-danger" onClick={() => deletePanel(p.id)}>Borrar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default PanelList;
