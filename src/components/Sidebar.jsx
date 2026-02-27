import React from 'react';

const Sidebar = ({ activeTab, setActiveTab }) => {
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard' },
        { id: 'instruments', label: 'Instrumentos' },
        { id: 'signals', label: 'Señales' },
        { id: 'cables', label: 'Cables' },
        { id: 'jbs', label: 'Cajas de Conexión (JB)' },
        { id: 'panels', label: 'Paneles' },
        { id: 'skids', label: 'Skids' },
        { id: 'typical_mountings', label: 'Típicos de Montaje' },
        { id: 'mto', label: 'Cómputo de Materiales (MTO)' },
        { id: 'coordinated', label: 'Listado Coordinado' },
    ];

    return (
        <aside className="sidebar">
            <h1>I&C Manager</h1>
            <nav>
                {menuItems.map(item => (
                    <div
                        key={item.id}
                        className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(item.id)}
                    >
                        {item.label}
                    </div>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;
