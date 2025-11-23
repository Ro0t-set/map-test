# MapLibre GL Clustering Demo

Progetto completo con MapLibre GL JS e TileServer GL per visualizzare clustering con somma di pesi.

## Struttura

```
/
├── docker-compose.yml
├── data/
│   └── osm.mbtiles (da scaricare)
├── index.html
├── app.js
└── README.md
```

## Setup

1. **Scarica osm.mbtiles**
   - Da [OpenMapTiles](https://openmaptiles.org/downloads/planet/)
   - O genera uno custom con OpenMapTiles tools
   - Posiziona il file in `data/osm.mbtiles`

2. **Avvia TileServer**
   ```bash
   docker-compose up -d
   ```

3. **Apri la mappa**
   - Apri `index.html` nel browser
   - Oppure usa un server locale:
   ```bash
   python3 -m http.server 3000
   ```
   Poi vai su http://localhost:3000

## Funzionalità

- Clustering con raggio 60px
- Somma dei pesi nei cluster (`total_weight`)
- Layer cluster con dimensione basata sul peso totale
- Layer punti singoli con dimensione basata sul peso individuale
- Label con somma pesi nei cluster
