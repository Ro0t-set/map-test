const map = new maplibregl.Map({
    container: 'map',
    style: 'http://localhost:8080/styles/basic-preview/style.json',
    center: [11.3426, 44.4949],
    zoom: 12
});

const geojson = {
    type: 'FeatureCollection',
    features: [
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3426, 44.4949] }, properties: { weight: 12 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3437, 44.4981] }, properties: { weight: 18 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3410, 44.5060] }, properties: { weight: 25 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3602, 44.4817] }, properties: { weight: 10 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3730, 44.5120] }, properties: { weight: 15 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3695, 44.5166] }, properties: { weight: 30 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3445, 44.5130] }, properties: { weight: 20 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3850, 44.4610] }, properties: { weight: 8 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.2832, 44.4978] }, properties: { weight: 22 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3540, 44.5460] }, properties: { weight: 17 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3138, 44.4957] }, properties: { weight: 14 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3749, 44.4828] }, properties: { weight: 19 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3501, 44.4935] }, properties: { weight: 11 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3478, 44.4902] }, properties: { weight: 23 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3399, 44.4921] }, properties: { weight: 9 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3312, 44.4970] }, properties: { weight: 16 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3280, 44.5002] }, properties: { weight: 14 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3575, 44.5021] }, properties: { weight: 21 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3630, 44.5080] }, properties: { weight: 17 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3699, 44.5055] }, properties: { weight: 28 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3721, 44.4980] }, properties: { weight: 13 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3800, 44.4905] }, properties: { weight: 22 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3841, 44.4850] }, properties: { weight: 11 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3899, 44.4802] }, properties: { weight: 15 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3922, 44.4748] }, properties: { weight: 19 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.3961, 44.4699] }, properties: { weight: 24 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4010, 44.4652] }, properties: { weight: 18 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4070, 44.4620] }, properties: { weight: 20 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4112, 44.4685] }, properties: { weight: 12 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4148, 44.4731] }, properties: { weight: 27 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4191, 44.4772] }, properties: { weight: 14 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4235, 44.4810] }, properties: { weight: 17 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4270, 44.4855] }, properties: { weight: 30 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4311, 44.4891] }, properties: { weight: 13 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4350, 44.4932] }, properties: { weight: 16 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4392, 44.4970] }, properties: { weight: 18 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4431, 44.5015] }, properties: { weight: 21 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4470, 44.5050] }, properties: { weight: 26 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4509, 44.5088] }, properties: { weight: 12 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4552, 44.5120] }, properties: { weight: 20 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4590, 44.5155] }, properties: { weight: 11 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4630, 44.5199] }, properties: { weight: 19 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4672, 44.5231] }, properties: { weight: 15 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4715, 44.5268] }, properties: { weight: 22 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4751, 44.5302] }, properties: { weight: 17 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4790, 44.5339] }, properties: { weight: 10 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4832, 44.5370] }, properties: { weight: 23 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4875, 44.5401] }, properties: { weight: 12 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4910, 44.5432] }, properties: { weight: 24 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4952, 44.5460] }, properties: { weight: 19 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.4990, 44.5491] }, properties: { weight: 14 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.5031, 44.5520] }, properties: { weight: 18 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.5070, 44.5550] }, properties: { weight: 27 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.5111, 44.5582] }, properties: { weight: 21 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.5152, 44.5609] }, properties: { weight: 13 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.5190, 44.5638] }, properties: { weight: 17 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.5232, 44.5669] }, properties: { weight: 30 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.5270, 44.5695] }, properties: { weight: 22 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.5315, 44.5720] }, properties: { weight: 18 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.5359, 44.5748] }, properties: { weight: 14 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.5400, 44.5775] }, properties: { weight: 19 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.5441, 44.5800] }, properties: { weight: 12 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.5482, 44.5828] }, properties: { weight: 23 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.5520, 44.5851] }, properties: { weight: 17 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.5561, 44.5878] }, properties: { weight: 16 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.5600, 44.5901] }, properties: { weight: 21 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.5642, 44.5929] }, properties: { weight: 11 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.5681, 44.5952] }, properties: { weight: 25 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.5720, 44.5975] }, properties: { weight: 14 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.5762, 44.5999] }, properties: { weight: 18 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.5801, 44.6020] }, properties: { weight: 20 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.5841, 44.6041] }, properties: { weight: 13 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.5880, 44.6062] }, properties: { weight: 26 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.5922, 44.6081] }, properties: { weight: 17 } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [11.5960, 44.6105] }, properties: { weight: 19 } }
    ]
};


map.on('load', () => {
    map.addSource('points', {
        type: 'geojson',
        data: geojson,
        cluster: true,
        clusterRadius: 50,
        clusterMaxZoom: 16,
        clusterProperties: {
            total_weight: ['+', ['get', 'weight']]
        }
    });

    // Layer blob cluster
    map.addLayer({
        id: 'clusters',
        type: 'circle',
        source: 'points',
        filter: ['has', 'point_count'],
        paint: {
            'circle-color': '#6A5ACD',
            'circle-opacity': 0.5,
            'circle-radius': [
                'interpolate',
                ['linear'],
                ['get', 'total_weight'],
                0, 25,
                50, 35,
                100, 45,
                200, 60
            ],
            'circle-blur': 0.6
        }
    });

    // Layer simboli cluster (somma pesi)
    map.addLayer({
        id: 'cluster-count',
        type: 'symbol',
        source: 'points',
        filter: ['has', 'point_count'],
        layout: {
            'text-field': ['get', 'total_weight'],
            'text-font': ['Noto Sans Regular'],
            'text-size': 13
        },
        paint: {
            'text-color': '#ffffff',
            'text-halo-color': '#6A5ACD',
            'text-halo-width': 2
        }
    });

    // Layer blob punti singoli
    map.addLayer({
        id: 'unclustered-point',
        type: 'circle',
        source: 'points',
        filter: ['!', ['has', 'point_count']],
        paint: {
            'circle-color': '#6A5ACD',
            'circle-opacity': 0.5,
            'circle-radius': [
                'interpolate',
                ['linear'],
                ['get', 'weight'],
                0, 12,
                10, 16,
                20, 20,
                30, 24
            ],
            'circle-blur': 0.6
        }
    });

    // Popup per hover
    const popup = new maplibregl.Popup({
        closeButton: false,
        closeOnClick: false
    });

    // Hover su cluster
    map.on('mouseenter', 'clusters', (e) => {
        map.getCanvas().style.cursor = 'pointer';

        const coordinates = e.features[0].geometry.coordinates.slice();
        const pointCount = e.features[0].properties.point_count;
        const totalWeight = e.features[0].properties.total_weight;

        popup.setLngLat(coordinates)
            .setHTML(`
                <div style="padding: 8px; font-family: sans-serif;">
                    <strong>Cluster</strong><br>
                    Punti: ${pointCount}<br>
                    Peso totale: ${totalWeight}
                </div>
            `)
            .addTo(map);
    });

    map.on('mouseleave', 'clusters', () => {
        map.getCanvas().style.cursor = '';
        popup.remove();
    });

    // Hover su punti singoli
    map.on('mouseenter', 'unclustered-point', (e) => {
        map.getCanvas().style.cursor = 'pointer';

        const coordinates = e.features[0].geometry.coordinates.slice();
        const weight = e.features[0].properties.weight;

        popup.setLngLat(coordinates)
            .setHTML(`
                <div style="padding: 8px; font-family: sans-serif;">
                    <strong>Punto singolo</strong><br>
                    Peso: ${weight}
                </div>
            `)
            .addTo(map);
    });

    map.on('mouseleave', 'unclustered-point', () => {
        map.getCanvas().style.cursor = '';
        popup.remove();
    });
});
