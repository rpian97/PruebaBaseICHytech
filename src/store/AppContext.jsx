import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

const initialInstruments = [
  {
    id: '1',
    tag: 'FIT-101',
    description: 'Inlet Flow Transmitter',
    servicio: 'Medición de caudal de entrada',
    ubicacion: 'Línea de proceso L-001',
    onOffSkid: 'Off-skid',
    areaSkid: 'Area 100',
    dimension: '2"',
    rating: '600#',
    proveedor: 'Vendor A',
    pidSheet: 'PID-001',
    observaciones: 'Calibración anual requerida',
    signalId: '1',
    mountingTypicalId: '1',
    datasheet: { range: '0-100 m3/h', accuracy: '0.5%' }
  },
];

const initialMountingTypicals = [
  {
    id: '1',
    name: 'Típico Soporte a Cañería',
    materials: [
      { itm: '1', description: 'Tubo de acero 1/2"', brand: 'Tenaris', model: 'Sch 80', quantity: 2, unit: 'm' },
      { itm: '2', description: 'Válvula de aguja 1/2"', brand: 'Swagelok', model: 'N-Series', quantity: 1, unit: 'u' },
      { itm: '3', description: 'Fitting 1/2" NPT-OD', brand: 'Swagelok', model: 'SS-810-1-8', quantity: 2, unit: 'u' }
    ]
  }
];

const initialSignals = [
  {
    id: '1',
    name: 'FLOW_IN',
    type: 'AI',
    instrumentId: '1',
    cableId: '1',
    pidSheet: 'PID-001',
    sistema: 'DCS',
    nivel: '4-20mA',
    rangoMin: '0',
    rangoMax: '100',
    unidades: 'm3/h',
    alarmLL: '5',
    alarmL: '10',
    alarmH: '90',
    alarmHH: '95',
    observaciones: 'Señal crítica'
  },
];

const initialCables = [
  {
    id: '1',
    tag: 'C-101',
    sistema: 'DCS',
    from: 'FIT-101',
    to: 'JB-101',
    formacion: '1Px1.5mm2',
    longitud: '25m',
    armado: 'Sí',
    asocSignals: ['1']
  },
];

const initialJBs = [
  {
    id: '1',
    tag: 'JB-101',
    areaSkid: 'Area 100',
    incomingCables: ['1'],
    outgoingCables: ['2'],
    datasheet: { size: '300x300x150', material: 'Stainless Steel', glands: '4xM20' }
  }
];

const initialPanels = [
  {
    id: '1',
    tag: 'PLC-01',
    sistema: 'DCS',
    ubicacion: 'Shelter 1',
    linkedCables: ['2']
  }
];

const initialSkids = [
  {
    id: '1',
    tag: 'SKID-01',
    pidSheet: 'PID-100',
    areaPiping: 'Area 200'
  }
];

export const AppProvider = ({ children }) => {
  const [instruments, setInstruments] = useState(() => {
    const saved = localStorage.getItem('instruments');
    return saved ? JSON.parse(saved) : initialInstruments;
  });

  const [signals, setSignals] = useState(() => {
    const saved = localStorage.getItem('signals');
    return saved ? JSON.parse(saved) : initialSignals;
  });

  const [cables, setCables] = useState(() => {
    const saved = localStorage.getItem('cables');
    return saved ? JSON.parse(saved) : initialCables;
  });

  const [junctionBoxes, setJunctionBoxes] = useState(() => {
    const saved = localStorage.getItem('junctionBoxes');
    return saved ? JSON.parse(saved) : initialJBs;
  });

  const [panels, setPanels] = useState(() => {
    const saved = localStorage.getItem('panels');
    return saved ? JSON.parse(saved) : initialPanels;
  });

  const [skids, setSkids] = useState(() => {
    const saved = localStorage.getItem('skids');
    return saved ? JSON.parse(saved) : initialSkids;
  });

  const [mountingTypicals, setMountingTypicals] = useState(() => {
    const saved = localStorage.getItem('mountingTypicals');
    return saved ? JSON.parse(saved) : initialMountingTypicals;
  });

  useEffect(() => {
    localStorage.setItem('instruments', JSON.stringify(instruments));
  }, [instruments]);

  useEffect(() => {
    localStorage.setItem('signals', JSON.stringify(signals));
  }, [signals]);

  useEffect(() => {
    localStorage.setItem('cables', JSON.stringify(cables));
  }, [cables]);

  useEffect(() => {
    localStorage.setItem('junctionBoxes', JSON.stringify(junctionBoxes));
  }, [junctionBoxes]);

  useEffect(() => {
    localStorage.setItem('panels', JSON.stringify(panels));
  }, [panels]);

  useEffect(() => {
    localStorage.setItem('skids', JSON.stringify(skids));
  }, [skids]);

  useEffect(() => {
    localStorage.setItem('mountingTypicals', JSON.stringify(mountingTypicals));
  }, [mountingTypicals]);

  const value = {
    instruments, setInstruments,
    signals, setSignals,
    cables, setCables,
    junctionBoxes, setJunctionBoxes,
    panels, setPanels,
    skids, setSkids,
    mountingTypicals, setMountingTypicals
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => useContext(AppContext);
