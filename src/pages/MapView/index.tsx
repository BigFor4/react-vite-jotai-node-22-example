import React, { useEffect, useRef, useState } from 'react';
import 'ol/ol.css';
import Map from 'ol/Map';
import View from 'ol/View';
import BottomButton from './BottomButton';
import DrawMesure from './Draw';
import { getTileLayer } from './Functions/getTileLayer';

const MapView: React.FC = () => {
    const wrapperRef = useRef<HTMLDivElement | null>(null);
    const mapRef = useRef<HTMLDivElement | null>(null);
    const [vectorLayer, setVectorLayer] = useState<any>(null);
    const [mapInstance, setMapInstance] = useState<Map | null>(null);

    useEffect(() => {
        const { layers } = getTileLayer('road');
        const map = new Map({
            target: mapRef.current!,
            layers,
            view: new View({
                center: [
                    6123876.7677666675, 2597811.8448653608, 6235725.072435323,
                    2850774.3872442916,
                ],
                zoom: 8,
            }),
        });
        setMapInstance(map);

        return () => {
            map.setTarget(null);
            (window as any).polygonDrawing = false;
            if (vectorLayer) {
                map.removeLayer(vectorLayer);
                setVectorLayer(null);
            }
        };
    }, []);

    return (
        <div
            ref={wrapperRef}
            style={{ position: 'relative', width: '100vw', height: '100vh' }}
        >
            <div
                ref={mapRef}
                style={{
                    width: '100%',
                    height: '100%',
                    backgroundColor: '#FFFFFF',
                }}
            />
            <div
                style={{
                    position: 'absolute',
                    right: 20,
                    top: 20,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                    zIndex: 999,
                }}
            >
                <DrawMesure mapInstance={mapInstance} />
            </div>
            <BottomButton map={mapInstance} />
        </div>
    );
};
export default MapView;
