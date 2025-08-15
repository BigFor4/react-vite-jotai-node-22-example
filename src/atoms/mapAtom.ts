import { atom } from 'jotai';

export const geometriesAtom = atom<[number, number, number, number][]>([]);

// Layer configuration
export interface GISLayer {
    id: string;
    name: string;
    layerName: string;
    visible: boolean;
    category: 'GIS_FILES' | 'ALL_POLE_STATUS';
}

export const gisLayersAtom = atom<GISLayer[]>([
    {
        id: 'dem_1m',
        name: 'Al Ain DEM 1m',
        layerName: 'taqa:AlAin_DEM_1m',
        visible: false,
        category: 'GIS_FILES',
    },
    {
        id: 'pneo_marseille',
        name: 'PNEO Marseille DSM',
        layerName: 'taqa:PNEO-MARSEILLE-DSM-E0.5',
        visible: false,
        category: 'GIS_FILES',
    },
    {
        id: 'electric_line_gis',
        name: 'Electric Line Segment (GIS)',
        layerName: 'taqa:PriOHElectricLineSegment',
        visible: false,
        category: 'GIS_FILES',
    },
    {
        id: 'electric_line_pole',
        name: 'Electric Line Segment',
        layerName: 'taqa:PriOHElectricLineSegment',
        visible: false,
        category: 'ALL_POLE_STATUS',
    },
    {
        id: 'straight_joint',
        name: 'Straight Joint',
        layerName: 'taqa:StraightJoint',
        visible: false,
        category: 'ALL_POLE_STATUS',
    },
    {
        id: 'support_structure',
        name: 'Support Structure',
        layerName: 'taqa:SupportStructure',
        visible: false,
        category: 'ALL_POLE_STATUS',
    },
    {
        id: 'transformer',
        name: 'Transformer',
        layerName: 'taqa:Transformer',
        visible: false,
        category: 'ALL_POLE_STATUS',
    },
    {
        id: 'capacitor_bank',
        name: 'Capacitor Bank',
        layerName: 'taqa:capacitor_bank',
        visible: false,
        category: 'ALL_POLE_STATUS',
    },
    {
        id: 'fault_indicator',
        name: 'Fault Indicator',
        layerName: 'taqa:fault_indicator',
        visible: false,
        category: 'ALL_POLE_STATUS',
    },
    {
        id: 'open_point',
        name: 'Open Point',
        layerName: 'taqa:openpoint',
        visible: false,
        category: 'ALL_POLE_STATUS',
    },
]);

export const mapInstanceAtom = atom<any>(null);
