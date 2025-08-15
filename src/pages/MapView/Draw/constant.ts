import { getLength, getArea } from 'ol/sphere';
import LineString from 'ol/geom/LineString';
import Polygon from 'ol/geom/Polygon';
import { Overlay } from 'ol';

export const unitConfigs: Record<
    string,
    {
        label: string;
        value: string;
        convert: (m: number) => number;
        convertArea: (m2: number) => string;
    }
> = {
    km: {
        label: 'km',
        value: 'km',
        convert: (m: number) => m / 1000,
        convertArea: (m2: number) => (m2 / 1000000).toFixed(2) + ' km²',
    },
    m: {
        label: 'm',
        value: 'm',
        convert: (m: number) => m,
        convertArea: (m2: number) => m2.toFixed(2) + ' m²',
    },
};

export const createLabelOverlay = (
    mid: number[],
    text: string,
    rotation?: number
) => {
    const el = document.createElement('div');
    el.style.background = 'rgba(255, 255, 255, 0.9)';
    el.style.border = '1px solid #0AB3A1';
    el.style.borderRadius = '4px';
    el.style.padding = '2px 4px';
    el.style.fontSize = '10px';
    el.style.color = '#0AB3A1';
    el.style.fontWeight = 'bold';
    el.style.pointerEvents = 'none';
    el.style.whiteSpace = 'nowrap';
    el.innerText = text;
    if (rotation !== undefined) {
        el.style.transform = `rotate(${rotation}rad)`;
        el.style.transformOrigin = 'center';
    }
    return new Overlay({
        element: el,
        position: mid,
        positioning: 'center-center',
        stopEvent: false,
        className: 'ol-overlay-label-unit-draw',
    });
};

export const renderOverlays = (
    mapInstance: any,
    feature: any,
    unit: string,
    isPolygon?: boolean
) => {
    if (!mapInstance || !feature) return [];
    const coords = getFeatureCoords(feature);
    if (coords.length < 2) return [];
    const overlays: Overlay[] = [];
    for (let i = 0; i < coords.length - 1; i++) {
        const c1 = coords[i];
        const c2 = coords[i + 1];
        const line = new LineString([c1, c2]);
        let len = getLength(line);
        len = unitConfigs[unit].convert(len);
        const mid = [(c1[0] + c2[0]) / 2, (c1[1] + c2[1]) / 2];
        const pixel1 = mapInstance.getPixelFromCoordinate(c1);
        const pixel2 = mapInstance.getPixelFromCoordinate(c2);
        const dx = pixel2[0] - pixel1[0];
        const dy = pixel2[1] - pixel1[1];
        let rotation = Math.atan2(dy, dx);
        if (Math.abs(rotation) > Math.PI / 2) {
            rotation = rotation > 0 ? rotation - Math.PI : rotation + Math.PI;
        }
        const overlay = createLabelOverlay(
            mid,
            `${len.toFixed(2)} ${unitConfigs[unit].label}`,
            rotation
        );
        mapInstance.addOverlay(overlay);
        overlays.push(overlay);
    }
    if (isPolygon && coords.length > 2) {
        let x = 0,
            y = 0;
        for (let i = 0; i < coords.length; i++) {
            x += coords[i][0];
            y += coords[i][1];
        }
        x = x / coords.length;
        y = y / coords.length;
        const polygonGeom = new Polygon([coords]);
        const areaValue = getArea(polygonGeom);
        const areaText = unitConfigs[unit].convertArea(areaValue);
        const areaOverlay = createLabelOverlay([x, y], areaText);
        mapInstance.addOverlay(areaOverlay);
        overlays.push(areaOverlay);
    }
    return overlays;
};

export const clearOverlays = (mapInstance) => {
    if (mapInstance) {
        const allOverlays = mapInstance.getOverlays().getArray().slice();
        allOverlays.forEach((overlay: any) => {
            if (
                overlay?.element?.classList?.contains(
                    'ol-overlay-label-unit-draw'
                )
            ) {
                mapInstance.removeOverlay(overlay);
            }
        });
    }
};

export const getFeatureCoords = (feature: any) => {
    if (!feature) return [];
    const geom = feature.getGeometry();
    if (!geom) return [];
    if (geom.getType() === 'Polygon') {
        return geom.getCoordinates()[0];
    } else if (geom.getType() === 'LineString') {
        return geom.getCoordinates();
    }
    return [];
};
