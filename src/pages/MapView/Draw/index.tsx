import React, { useState, useEffect } from 'react';
import Draw from 'ol/interaction/Draw';
import VectorSource from 'ol/source/Vector';
import VectorLayer from 'ol/layer/Vector';
import { Style, Fill, Stroke } from 'ol/style';
import { Button } from 'antd';
import RulerIcon from '@assets/icons/ruler.svg?react';
import AreaIcon from '@assets/icons/area.svg?react';
import { Overlay } from 'ol';
import { clearOverlays, renderOverlays, unitConfigs } from './constant';

interface DrawMesureProps {
    mapInstance: any;
}
let tempOverlays: Overlay[] = [];
const DrawMesure: React.FC<DrawMesureProps> = ({ mapInstance }) => {
    const [drawSource, setDrawSource] = useState<any>(null);
    const [drawInteraction, setDrawInteraction] = useState<any>(null);
    const [drawingLine, setDrawingLine] = useState(false);
    const [drawingPolygon, setDrawingPolygon] = useState(false);
    const unitKeys = Object.keys(unitConfigs);
    const [unit, setUnit] = useState(unitKeys[0]);
    const [allFeatures, setAllFeatures] = useState<any[]>([]);
    const [currentFeature, setCurrentFeature] = useState<any>(null);

    useEffect(() => {
        if (!mapInstance) return;
        const source = new VectorSource();
        const layer = new VectorLayer({
            source,
            style: (feature) => {
                if (feature.getGeometry().getType() === 'LineString') {
                    return new Style({
                        stroke: new Stroke({
                            color: '#0AB3A1',
                            width: 2,
                        }),
                    });
                }
                return new Style({
                    fill: new Fill({ color: 'rgba(223, 255, 223, 0.1)' }),
                    stroke: new Stroke({
                        color: '#0AB3A1',
                        width: 2,
                    }),
                });
            },
        });
        mapInstance.addLayer(layer);
        setDrawSource(source);
        return () => {
            mapInstance.removeLayer(layer);
            setDrawSource(null);
        };
    }, [mapInstance, drawingLine, drawingPolygon]);

    useEffect(() => {
        if (!mapInstance || !drawSource) return;
        if (drawInteraction) {
            mapInstance.removeInteraction(drawInteraction);
            setDrawInteraction(null);
        }
        let sketchFeature: any = null;
        let geometryListener: any = null;
        const isLine = drawingLine;
        const isPolygon = drawingPolygon;
        if (!isLine && !isPolygon) return;
        const drawType = isLine ? 'LineString' : 'Polygon';
        const draw = new Draw({
            source: drawSource,
            type: drawType,
        });
        draw.on('drawstart', (evt) => {
            sketchFeature = evt.feature;
            geometryListener = sketchFeature.getGeometry().on('change', () => {
                tempOverlays.forEach((o) => mapInstance.removeOverlay(o));
                tempOverlays = [];
                const geom = sketchFeature.getGeometry();
                if (!geom || geom.getType() !== drawType) return;
                tempOverlays.push(
                    ...renderOverlays(
                        mapInstance,
                        sketchFeature,
                        unit,
                        isPolygon
                    )
                );
            });
            setCurrentFeature(sketchFeature);
        });

        draw.on('drawend', (evt) => {
            if (geometryListener) {
                geometryListener.target.un('change', geometryListener.listener);
            }
            tempOverlays.forEach((o) => mapInstance.removeOverlay(o));
            tempOverlays = [];
            const feature = evt.feature;
            const geom = feature.getGeometry();
            if (geom && geom.getType() === drawType) {
                renderOverlays(mapInstance, feature, unit, isPolygon);
            }
            setCurrentFeature(null);
            setAllFeatures((prev) => [...prev, feature]);
            setTimeout(() => {
                if (isLine) setDrawingLine(true);
                if (isPolygon) setDrawingPolygon(true);
            }, 0);
        });
        mapInstance.addInteraction(draw);
        setDrawInteraction(draw);
        const dblClickHandler = () => {
            if (draw && draw.getActive()) {
                draw.finishDrawing();
            }
        };
        mapInstance.getViewport().addEventListener('dblclick', dblClickHandler);
        return () => {
            mapInstance
                .getViewport()
                .removeEventListener('dblclick', dblClickHandler);
            mapInstance.removeInteraction(draw);
            setDrawInteraction(null);
            tempOverlays.forEach((o) => mapInstance.removeOverlay(o));
            tempOverlays = [];
        };
    }, [drawingLine, drawingPolygon, drawSource, mapInstance]);

    useEffect(() => {
        return () => {
            if (drawSource) {
                drawSource.clear();
            }
            setDrawInteraction(null);
            setAllFeatures([]);
            setCurrentFeature(null);
            clearOverlays(mapInstance);
            tempOverlays = [];
        };
    }, []);

    const clearFeatures = () => {
        if (!mapInstance || !drawSource) return;
        if (drawSource) {
            allFeatures.forEach((f) => drawSource.removeFeature(f));
        }
        clearOverlays(mapInstance);
        setAllFeatures([]);
    };
    const handleUnitToggle = () => {
        if (!mapInstance || !drawSource) return;
        const idx = unitKeys.indexOf(unit);
        const nextUnit = unitKeys[(idx + 1) % unitKeys.length];
        clearOverlays(mapInstance);
        const changeOverLay = (feature) => {
            if (!feature) return [];
            return renderOverlays(
                mapInstance,
                feature,
                nextUnit,
                drawingPolygon
            );
        };
        allFeatures.forEach((feature) => {
            changeOverLay(feature);
        });
        tempOverlays = changeOverLay(currentFeature);
        setUnit(nextUnit);
    };
    const handleLineDraw = () => {
        if (drawingLine) {
            setDrawingLine(false);
            clearFeatures();
        } else {
            setDrawingLine(true);
            setDrawingPolygon(false);
            clearFeatures();
        }
    };
    const handlePolygonDraw = () => {
        if (drawingPolygon) {
            setDrawingPolygon(false);
            clearFeatures();
        } else {
            setDrawingPolygon(true);
            setDrawingLine(false);
            clearFeatures();
        }
    };

    return (
        <>
            <Button
                onClick={handleUnitToggle}
                style={{
                    borderRadius: 10,
                    width: 40,
                    height: 40,
                    fontWeight: '500',
                    textDecoration: 'none',
                    position: 'relative',
                }}
            >
                <span
                    style={{
                        position: 'relative',
                        display: 'inline-block',
                    }}
                >
                    {unitConfigs[unit].label?.toUpperCase()}
                    <span
                        style={{
                            position: 'absolute',
                            bottom: '-5px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            width: 16,
                            height: 3,
                            backgroundColor: '#BABAC4',
                            borderRadius: 100,
                        }}
                    />
                </span>
            </Button>
            <Button
                style={{
                    borderRadius: 10,
                    width: 40,
                    height: 40,
                    background: drawingLine ? '#0AB3A1' : undefined,
                    color: drawingLine ? 'white' : undefined,
                }}
                icon={<RulerIcon />}
                onClick={handleLineDraw}
            />
            <Button
                style={{
                    borderRadius: 10,
                    width: 40,
                    height: 40,
                    background: drawingPolygon ? '#0AB3A1' : undefined,
                    color: drawingPolygon ? 'white' : undefined,
                }}
                icon={
                    <AreaIcon
                        style={{ color: drawingPolygon ? 'white' : undefined }}
                    />
                }
                onClick={handlePolygonDraw}
            />
        </>
    );
};

export default DrawMesure;
