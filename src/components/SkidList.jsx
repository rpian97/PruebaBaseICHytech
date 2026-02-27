import React from 'react';
import { useAppContext } from '../store/AppContext';

const SkidList = () => {
    const { skids, setSkids } = useAppContext();

    const addSkid = () => {
        const newSkid = {
            id: Date.now().toString(),
            tag: 'NUEVO_SKID',
            pidSheet: '',
            areaPiping: ''
        };
        setSkids([...skids, newSkid]);
    };

    const deleteSkid = (id) => {
        setSkids(skids.filter(s => s.id !== id));
    };

    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <h3>Listado de Skids</h3>
                <button className="btn" onClick={addSkid}>+ Añadir Skid</button>
            </div>
            <table className="table">
                <thead>
                    <tr>
                        <th>Tag</th>
                        <th>Hoja P&ID</th>
                        <th>Área Piping</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {skids.map(s => (
                        <tr key={s.id}>
                            <td>{s.tag}</td>
                            <td>{s.pidSheet}</td>
                            <td>{s.areaPiping}</td>
                            <td>
                                <button className="btn btn-danger" onClick={() => deleteSkid(s.id)}>Borrar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default SkidList;
