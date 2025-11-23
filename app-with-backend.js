const map = new maplibregl.Map({
    container: 'map',
    style: 'http://localhost:8080/styles/basic-preview/style.json',
    center: [11.3426, 44.4949],
    zoom: 12
});

// Indirizzi di Bologna da geocodificare
const addresses = [
    { address: 'Piazza Maggiore, Bologna', weight: 12 },
    { address: 'Via Indipendenza 1, Bologna', weight: 18 },
    { address: 'Stazione Bologna Centrale', weight: 25 },
    { address: 'Giardini Margherita, Bologna', weight: 10 },
    { address: 'Via San Donato 147, Bologna', weight: 15 },
    { address: 'Via della Fiera 20, Bologna', weight: 30 },
    { address: 'Via Zanardi 20, Bologna', weight: 20 },
    { address: 'Via San Mamolo 105, Bologna', weight: 8 },
    { address: 'Via Saffi 32, Bologna', weight: 22 },
    { address: 'Via Corticella 100, Bologna', weight: 17 },
    { address: 'Via Emilia Ponente 50, Bologna', weight: 14 },
    { address: 'Via Massarenti 9, Bologna', weight: 19 },
    { address: 'Via Rizzoli 21, Bologna', weight: 11 },
    { address: 'Via Zamboni 33, Bologna', weight: 23 },
    { address: 'Via Marconi 67, Bologna', weight: 9 },
    { address: 'Via Stalingrado 71, Bologna', weight: 16 },
    { address: 'Via del Pratello 15, Bologna', weight: 14 },
    { address: 'Via Saragozza 10, Bologna', weight: 21 },
    { address: 'Via Santo Stefano 43, Bologna', weight: 17 },
    { address: 'Via Farini 30, Bologna', weight: 28 },
    { address: 'Via Ugo Bassi 15, Bologna', weight: 13 },
    { address: 'Via Riva di Reno 75, Bologna', weight: 19 },
    { address: 'Via delle Moline 20, Bologna', weight: 11 },
    { address: 'Piazza San Domenico, Bologna', weight: 16 },
    { address: 'Via Castiglione 44, Bologna', weight: 14 },
    { address: 'Via Belmeloro 10, Bologna', weight: 8 },
    { address: 'Via Petroni 15, Bologna', weight: 12 },
    { address: 'Piazza Verdi, Bologna', weight: 20 },
    { address: 'Via San Vitale 45, Bologna', weight: 15 },
    { address: 'Via Augusto Righi 30, Bologna', weight: 10 },
    { address: 'Via Irnerio 25, Bologna', weight: 13 },
    { address: 'Via Garibaldi 5, Bologna', weight: 18 },
    { address: 'Via Nosadella 50, Bologna', weight: 9 },
    { address: 'Via Galliera 40, Bologna', weight: 17 },
    { address: 'Via Mazzini 65, Bologna', weight: 12 },
    { address: 'Via San Felice 80, Bologna', weight: 16 },
    { address: 'Via DAzeglio 35, Bologna', weight: 14 },
    { address: 'Via Malcontenti 12, Bologna', weight: 11 },
    { address: 'Via San Petronio Vecchio 5, Bologna', weight: 8 },
    { address: 'Via Goito 18, Bologna', weight: 13 },
    { address: 'Piazza Aldrovandi, Bologna', weight: 10 },
    { address: 'Via Fondazza 25, Bologna', weight: 15 },
    { address: 'Via Oberdan 10, Bologna', weight: 12 },
    { address: 'Via Mentana 7, Bologna', weight: 9 },
    { address: 'Via Guerrazzi 20, Bologna', weight: 14 },
    { address: 'Via Testoni 4, Bologna', weight: 11 },
    { address: 'Via Caprarie 8, Bologna', weight: 16 },
    { address: 'Via Clavature 12, Bologna', weight: 13 },
    { address: 'Via Pescherie Vecchie 3, Bologna', weight: 19 },
    { address: 'Via Drapperie 6, Bologna', weight: 17 },
    { address: 'Via Altabella 15, Bologna', weight: 10 },
    { address: 'Via Carbonesi 5, Bologna', weight: 8 },
    { address: 'Via Marsala 12, Bologna', weight: 14 },
    { address: 'Via Azzo Gardino 65, Bologna', weight: 11 },
    { address: 'Via Lame 118, Bologna', weight: 15 },
    { address: 'Via Matteotti 20, Bologna', weight: 13 },
    { address: 'Via Belle Arti 56, Bologna', weight: 12 },
    { address: 'Via Barberia 4, Bologna', weight: 9 },
    { address: 'Via Porta Nova 2, Bologna', weight: 16 },
    { address: 'Via Val dAposa 7, Bologna', weight: 10 },
    { address: 'Via Farini 15, Bologna', weight: 14 },
    { address: 'Via Castiglione 10, Bologna', weight: 11 },
    { address: 'Via Santo Stefano 9, Bologna', weight: 18 },
    { address: 'Via Santo Stefano 20, Bologna', weight: 15 },
    { address: 'Piazza della Mercanzia, Bologna', weight: 20 },
    { address: 'Via Archiginnasio 1, Bologna', weight: 22 },
    { address: 'Via Collegio di Spagna 4, Bologna', weight: 8 },
    { address: 'Via Senzanome 7, Bologna', weight: 9 },
    { address: 'Via Valdonica 5, Bologna', weight: 11 },
    { address: 'Via Marsili 12, Bologna', weight: 13 },
    { address: 'Via Centotrecento 8, Bologna', weight: 10 },
    { address: 'Via Volturno 15, Bologna', weight: 14 },
    { address: 'Via San Simone 10, Bologna', weight: 12 },
    { address: 'Via Mirasole 22, Bologna', weight: 16 },
    { address: 'Via Righi 5, Bologna', weight: 9 },
    { address: 'Via Fiaccacollo 4, Bologna', weight: 8 },
    { address: 'Via del Guasto 3, Bologna', weight: 11 },
    { address: 'Via Porta di Castello 7, Bologna', weight: 13 },
    { address: 'Via San Gervasio 14, Bologna', weight: 10 },
    { address: 'Via Orfeo 25, Bologna', weight: 12 },
    { address: 'Via Cartoleria 10, Bologna', weight: 15 },
    { address: 'Via Bertiera 3, Bologna', weight: 9 },
    { address: 'Via Borgonuovo 6, Bologna', weight: 14 },
    { address: 'Via Begatto 8, Bologna', weight: 11 },
    { address: 'Via San Gervasio e Protasio 4, Bologna', weight: 8 },
    { address: 'Via Castellata 11, Bologna', weight: 13 },
    { address: 'Via Azzogardino 20, Bologna', weight: 16 },
    { address: 'Via Sacco 14, Bologna', weight: 10 },
    { address: 'Via Piella 16, Bologna', weight: 12 },
    { address: 'Via Orfeo 8, Bologna', weight: 9 },
    { address: 'Via Alessandrini 13, Bologna', weight: 14 },
    { address: 'Via Benedetto XIV 5, Bologna', weight: 11 },
    { address: 'Via Solferino 15, Bologna', weight: 15 },
    { address: 'Via Montegrappa 9, Bologna', weight: 13 },
    { address: 'Piazza Malpighi, Bologna', weight: 18 },
    { address: 'Via Begatto 12, Bologna', weight: 10 },
    { address: 'Via San Giorgio 3, Bologna', weight: 8 },
    { address: 'Via Polese 30, Bologna', weight: 14 },
    { address: 'Via Battibecco 4, Bologna', weight: 9 },
    { address: 'Via Urbana 12, Bologna', weight: 11 },
    { address: 'Via Riva Reno 57, Bologna', weight: 16 },
    { address: 'Via Marconi 2, Bologna', weight: 13 },
    { address: 'Piazza dei Martiri 3, Bologna', weight: 15 },
    { address: 'Via Cesare Battisti 11, Bologna', weight: 12 },
    { address: 'Via Caduti di Cefalonia 4, Bologna', weight: 10 },
    { address: 'Via Rialto 25, Bologna', weight: 14 },
    { address: 'Via Benedetto Croce 6, Bologna', weight: 9 },
    { address: 'Via Andrea Costa 100, Bologna', weight: 17 },
    { address: 'Via Saffi 56, Bologna', weight: 13 },
    { address: 'Via Saragozza 25, Bologna', weight: 16 },
    { address: 'Via San Mamolo 24, Bologna', weight: 11 },
    { address: 'Via Guerrazzi 35, Bologna', weight: 15 },
    { address: 'Via Emilia Levante 28, Bologna', weight: 12 },
    { address: 'Via San Donato 26, Bologna', weight: 14 },
    { address: 'Via Massarenti 36, Bologna', weight: 18 },
    { address: 'Via Mura di Porta Galliera 1, Bologna', weight: 10 },
    { address: 'Via Larga 22, Bologna', weight: 13 },
    { address: 'Via Del Commercio Associato 7, Bologna', weight: 9 }
];

let geojson = {
    type: 'FeatureCollection',
    features: []
};

// Riferimenti elementi UI
const loadingBar = document.getElementById('loading-bar');
const loadingText = document.getElementById('loading-text');
const progressBar = document.getElementById('progress-bar');
const successCount = document.getElementById('success-count');
const failedCount = document.getElementById('failed-count');
const failedList = document.getElementById('failed-list');

// Geocodifica usando il backend
(async () => {
    const startTime = Date.now();
    console.log('Inizio geocoding tramite backend...');

    // Mostra barra di caricamento
    loadingBar.classList.add('active');
    loadingText.textContent = `Geocoding in corso... 0/${addresses.length}`;
    progressBar.style.width = '0%';

    const results = await geocodeBatch(
        addresses,
        // Callback progresso
        (progress) => {
            // Aggiorna barra di caricamento
            const percentage = (progress.completed / progress.total) * 100;
            progressBar.style.width = `${percentage}%`;
            loadingText.textContent = `Geocoding in corso... ${progress.completed}/${progress.total}`;

            // Aggiorna legenda
            successCount.textContent = `Geocodificati: ${progress.completed - progress.failed}`;
            failedCount.textContent = `Falliti: ${progress.failed}`;

            // Mostra lista indirizzi falliti
            if (progress.failedAddresses && progress.failedAddresses.length > 0) {
                failedList.innerHTML = '<strong style="display: block; margin-top: 10px;">Indirizzi non trovati:</strong>' +
                    progress.failedAddresses.map(addr =>
                        `<div class="failed-address">${addr}</div>`
                    ).join('');
            }
        },
        // Callback per ogni risultato (aggiornamento mappa in tempo reale)
        (result) => {
            // Aggiungi punto alla mappa in tempo reale
            geojson.features.push({
                type: 'Feature',
                geometry: {
                    type: 'Point',
                    coordinates: result.coordinates
                },
                properties: {
                    weight: result.weight,
                    address: result.address
                }
            });

            // Aggiorna la mappa
            if (map.getSource('points')) {
                map.getSource('points').setData(geojson);
            }
        }
    );

    const endTime = Date.now();
    console.log(`Geocoding completato in ${(endTime - startTime) / 1000} secondi`);
    console.log(`${results.length}/${addresses.length} indirizzi geocodificati`);

    // Nascondi barra di caricamento dopo 2 secondi
    setTimeout(() => {
        loadingBar.classList.remove('active');
    }, 2000);
})();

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
        const address = e.features[0].properties.address || '';

        popup.setLngLat(coordinates)
            .setHTML(`
                <div style="padding: 8px; font-family: sans-serif;">
                    <strong>Punto singolo</strong><br>
                    Peso: ${weight}<br>
                    ${address ? `<small>${address}</small>` : ''}
                </div>
            `)
            .addTo(map);
    });

    map.on('mouseleave', 'unclustered-point', () => {
        map.getCanvas().style.cursor = '';
        popup.remove();
    });
});
