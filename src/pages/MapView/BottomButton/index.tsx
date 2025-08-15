import React, { useState } from 'react';
import { Button } from 'antd';
import ZoomInIcon from '@assets/icons/zoom-in.svg?react';
import ZoomOutIcon from '@assets/icons/zoom-out.svg?react';
import FullScreenIcon from '@assets/icons/full-screen.svg?react';
import RoadMapIcon from '@assets/icons/road-map.svg?react';
import SatelliteIcon from '@assets/icons/satellite.svg?react';
import HybridMapIcon from '@assets/icons/hybrid-map.svg?react';
import { getTileLayer } from '../Functions/getTileLayer';

const mapTypes = [
    { key: 'road', label: 'Roadmap', icon: RoadMapIcon },
    { key: 'satellite', label: 'Satellite', icon: SatelliteIcon },
    { key: 'hybrid', label: 'Hybrid', icon: HybridMapIcon },
];

const baseButtonStyle = {
    border: 'none',
    borderRadius: 5,
    height: 32,
    minWidth: 80,
    fontSize: '12px',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    paddingLeft: 8,
    paddingRight: 8,
};

export default function BottomButton({ map }) {
    const [currentMapType, setCurrentMapType] = useState('road');

    const handleMapTypeChange = (mapType: string) => {
        if (map) {
            // Remove existing layers
            const layers = map.getLayers();
            layers.clear();

            // Add new layers based on map type
            const { layers: newLayers } = getTileLayer(
                mapType as 'road' | 'satellite' | 'hybrid'
            );
            newLayers.forEach((layer) => {
                map.addLayer(layer);
            });

            setCurrentMapType(mapType);
        }
    };

    const handleZoomIn = () => {
        if (map) {
            const view = map.getView();
            view.setZoom(view.getZoom()! + 1);
        }
    };
    const handleZoomOut = () => {
        if (map) {
            const view = map.getView();
            view.setZoom(view.getZoom()! - 1);
        }
    };
    const handleFullScreen = () => {
        if (document.fullscreenElement) {
            document.exitFullscreen();
        } else {
            document.documentElement.requestFullscreen();
        }
    };
    return (
        <>
            <div
                style={{
                    display: 'flex',
                    gap: 5,
                    position: 'absolute',
                    bottom: 20,
                    left: 20,
                    zIndex: 999,
                }}
            >
                <div
                    className="map-type-buttons"
                    style={{
                        display: 'flex',
                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                        borderRadius: 8,
                        padding: '4px',
                        backdropFilter: 'blur(10px)',
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                    }}
                >
                    {mapTypes.map(({ key, label, icon: Icon }) => {
                        const isActive = currentMapType === key;
                        return (
                            <Button
                                key={key}
                                onClick={() => handleMapTypeChange(key)}
                                style={{
                                    ...baseButtonStyle,
                                    backgroundColor: isActive
                                        ? '#0AB3A1'
                                        : 'transparent',
                                    color: isActive ? 'white' : '',
                                }}
                                icon={
                                    <Icon
                                        style={{
                                            color: isActive ? 'white' : '',
                                            width: 14,
                                            height: 14,
                                        }}
                                    />
                                }
                            >
                                <span>{label}</span>
                            </Button>
                        );
                    })}
                </div>
            </div>
            <div
                style={{
                    display: 'flex',
                    gap: 5,
                    position: 'absolute',
                    bottom: 20,
                    right: 20,
                    zIndex: 999,
                }}
            >
                <div style={{ display: 'flex' }}>
                    <Button
                        onClick={handleZoomIn}
                        style={{
                            borderRadius: 0,
                            borderTopLeftRadius: 10,
                            borderBottomLeftRadius: 10,
                            width: 40,
                            height: 40,
                        }}
                        icon={<ZoomInIcon />}
                    />
                    <Button
                        onClick={handleZoomOut}
                        style={{
                            borderRadius: 0,
                            borderTopRightRadius: 10,
                            borderBottomRightRadius: 10,
                            width: 40,
                            height: 40,
                        }}
                        icon={<ZoomOutIcon />}
                    />
                </div>
                <Button
                    onClick={handleFullScreen}
                    style={{
                        borderRadius: 10,
                        width: 40,
                        height: 40,
                    }}
                    icon={<FullScreenIcon />}
                />
            </div>
        </>
    );
}
