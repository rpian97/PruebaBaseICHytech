import React from 'react';
import { useAppContext } from '../store/AppContext';

const MTOView = () => {
    const { instruments, mountingTypicals, cables, junctionBoxes } = useAppContext();

    // 1. Compute Mounting Typical Materials
    const typicalMaterialsMTO = {};
    instruments.forEach(inst => {
        if (inst.mountingTypicalId) {
            const typical = mountingTypicals.find(t => t.id === inst.mountingTypicalId);
            if (typical) {
                typical.materials.forEach(mat => {
                    const key = `${mat.description}|${mat.brand}|${mat.model}|${mat.unit}`;
                    if (!typicalMaterialsMTO[key]) {
                        typicalMaterialsMTO[key] = { ...mat, totalQuantity: 0 };
                    }
                    typicalMaterialsMTO[key].totalQuantity += mat.quantity;
                });
            }
        }
    });

    // 2. Compute Cables MTO
    const cablesMTO = {};
    cables.forEach(cable => {
        const key = `${cable.formacion}|${cable.armado ? 'Armado' : 'No Armado'}`;
        const length = parseFloat(cable.longitud) || 0;
        if (!cablesMTO[key]) {
            cablesMTO[key] = { formation: cable.formacion, armado: cable.armado, totalLength: 0 };
        }
        cablesMTO[key].totalLength += length;
    });

    // 3. Compute Junction Boxes MTO
    const jbsMTO = {};
    junctionBoxes.forEach(jb => {
        const key = jb.datasheet?.size || 'Standard';
        if (!jbsMTO[key]) {
            jbsMTO[key] = { type: key, material: jb.datasheet?.material || 'N/A', count: 0 };
        }
        jbsMTO[key].count += 1;
    });

    // 4. Compute Glands MTO
    const glandsMTO = {};
    const addGland = (type) => {
        if (!glandsMTO[type]) glandsMTO[type] = 0;
        glandsMTO[type] += 1;
    };

    // From JBs
    junctionBoxes.forEach(jb => {
        if (jb.datasheet?.glands) {
            // Simple parsing: "4xM20"
            const parts = jb.datasheet.glands.split('x');
            if (parts.length === 2) {
                const count = parseInt(parts[0]);
                const size = parts[1];
                for (let i = 0; i < count; i++) addGland(size);
            }
        }
    });
    // From Instruments (assuming 1 per instrument)
    instruments.forEach(() => addGland('M20 (Inst)'));

    return (
        <div className="mto-view">
            <h2>Cómputo de Materiales (MTO)</h2>

            <section className="mto-section">
                <h3>1. Materiales de Montaje (Típicos)</h3>
                <table className="mto-table">
                    <thead>
                        <tr>
                            <th>Descripción</th>
                            <th>Marca/Modelo</th>
                            <th>Cantidad Total</th>
                            <th>Unidad</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Object.values(typicalMaterialsMTO).map((mat, idx) => (
                            <tr key={idx}>
                                <td>{mat.description}</td>
                                <td>{mat.brand} {mat.model}</td>
                                <td>{mat.totalQuantity}</td>
                                <td>{mat.unit}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            <section className="mto-section">
                <h3>2. Cables</h3>
                <table className="mto-table">
                    <thead>
                        <tr>
                            <th>Formación</th>
                            <th>Tipo</th>
                            <th>Longitud Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Object.values(cablesMTO).map((cable, idx) => (
                            <tr key={idx}>
                                <td>{cable.formation}</td>
                                <td>{cable.armado}</td>
                                <td>{cable.totalLength} m</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            <section className="mto-section">
                <h3>3. Cajas de Conexionado (JB)</h3>
                <table className="mto-table">
                    <thead>
                        <tr>
                            <th>Tipo/Tamaño</th>
                            <th>Material</th>
                            <th>Cantidad</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Object.values(jbsMTO).map((jb, idx) => (
                            <tr key={idx}>
                                <td>{jb.type}</td>
                                <td>{jb.material}</td>
                                <td>{jb.count}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            <section className="mto-section">
                <h3>4. Prensacables</h3>
                <table className="mto-table">
                    <thead>
                        <tr>
                            <th>Tipo/Medida</th>
                            <th>Cantidad Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Object.entries(glandsMTO).map(([type, count], idx) => (
                            <tr key={idx}>
                                <td>{type}</td>
                                <td>{count}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
        </div>
    );
};

export default MTOView;
