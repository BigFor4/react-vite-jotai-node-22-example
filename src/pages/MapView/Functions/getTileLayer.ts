import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import XYZ from 'ol/source/XYZ';
import LayerGroup from 'ol/layer/Group';

type MapType = 'road' | 'satellite' | 'hybrid';

export const getTileLayer = (mapType: MapType = 'road') => {
    let tileSource;

    switch (mapType) {
        case 'road':
            tileSource = new OSM();
            break;
        case 'satellite':
            tileSource = new XYZ({
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
            });
            break;
        case 'hybrid':
            tileSource = new LayerGroup({
                layers: [
                    new TileLayer({
                        source: new XYZ({
                            url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
                        }),
                    }),
                    new TileLayer({
                        source: new XYZ({
                            url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
                        }),
                    }),
                ],
            });
            break;
        default:
            tileSource = new OSM();
    }

    const layers = [
        mapType === 'hybrid'
            ? tileSource
            : new LayerGroup({
                  layers: [
                      new TileLayer({
                          source: tileSource,
                      }),
                  ],
              }),
    ];

    return {
        layers,
    };
};
