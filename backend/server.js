const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Cache per evitare richieste duplicate
const geocodeCache = new Map();

// URL del geocoder (Nominatim locale o fallback a Nominatim pubblico)
const NOMINATIM_LOCAL_URL = process.env.NOMINATIM_LOCAL_URL || 'http://nominatim:8080';
const USE_LOCAL_NOMINATIM = process.env.USE_LOCAL_NOMINATIM !== 'false';

console.log(`Geocoder configurato: ${USE_LOCAL_NOMINATIM ? 'Nominatim locale' : 'Nominatim pubblico'}`);
console.log(`URL: ${USE_LOCAL_NOMINATIM ? NOMINATIM_LOCAL_URL : 'https://nominatim.openstreetmap.org'}`);

// Funzione geocoding con Nominatim locale (self-hosted, veloce, nessun rate limit!)
async function geocodeWithLocalNominatim(address) {
    try {
        const url = `${NOMINATIM_LOCAL_URL}/search?format=json&q=${encodeURIComponent(address)}&limit=1`;

        const response = await fetch(url, {
            headers: {
                'User-Agent': 'GeocodingBackend/1.0'
            }
        });

        const data = await response.json();

        if (data && data[0]) {
            const result = {
                lon: parseFloat(data[0].lon),
                lat: parseFloat(data[0].lat),
                display_name: data[0].display_name
            };
            return result;
        }

        return null;
    } catch (error) {
        console.error(`Errore Nominatim locale per ${address}:`, error.message);
        return null;
    }
}

// Rate limiting per Nominatim
let nominatimLastRequestTime = 0;
const NOMINATIM_MIN_INTERVAL = 1100; // 1.1 secondi

// Funzione geocoding con Nominatim (fallback, con rate limiting)
async function geocodeWithNominatim(address) {
    const now = Date.now();
    const timeSinceLastRequest = now - nominatimLastRequestTime;
    if (timeSinceLastRequest < NOMINATIM_MIN_INTERVAL) {
        await new Promise(resolve => setTimeout(resolve, NOMINATIM_MIN_INTERVAL - timeSinceLastRequest));
    }

    try {
        const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1`;

        nominatimLastRequestTime = Date.now();
        const response = await fetch(url, {
            headers: {
                'User-Agent': 'GeocodingBackend/1.0'
            }
        });

        const data = await response.json();

        if (data && data[0]) {
            const result = {
                lon: parseFloat(data[0].lon),
                lat: parseFloat(data[0].lat),
                display_name: data[0].display_name
            };
            return result;
        }

        return null;
    } catch (error) {
        console.error(`Errore Nominatim per ${address}:`, error);
        return null;
    }
}

// Funzione geocoding principale
async function geocodeAddress(address) {
    // Check cache
    if (geocodeCache.has(address)) {
        console.log(`Cache hit: ${address}`);
        return geocodeCache.get(address);
    }

    // Prova prima con Nominatim locale (se disponibile), poi fallback a Nominatim pubblico
    let result = null;

    if (USE_LOCAL_NOMINATIM) {
        result = await geocodeWithLocalNominatim(address);
    }

    // Fallback a Nominatim pubblico se Nominatim locale fallisce
    if (!result) {
        console.log(`Fallback a Nominatim pubblico per: ${address}`);
        result = await geocodeWithNominatim(address);
    }

    // Salva in cache se trovato
    if (result) {
        geocodeCache.set(address, result);
    }

    return result;
}

// Endpoint: geocode singolo indirizzo
app.post('/api/geocode', async (req, res) => {
    const { address } = req.body;

    if (!address) {
        return res.status(400).json({ error: 'Indirizzo mancante' });
    }

    const result = await geocodeAddress(address);

    if (result) {
        res.json(result);
    } else {
        res.status(404).json({ error: 'Indirizzo non trovato' });
    }
});

// Endpoint: geocode batch (array di indirizzi)
app.post('/api/geocode/batch', async (req, res) => {
    const { addresses } = req.body;

    if (!addresses || !Array.isArray(addresses)) {
        return res.status(400).json({ error: 'Array di indirizzi mancante' });
    }

    const results = [];
    const failed = [];

    for (const item of addresses) {
        const result = await geocodeAddress(item.address);

        if (result) {
            results.push({
                address: item.address,
                weight: item.weight,
                coordinates: [result.lon, result.lat],
                display_name: result.display_name
            });
        } else {
            console.warn(`Geocoding fallito per: ${item.address}`);
            failed.push(item.address);
        }
    }

    res.json({
        total: addresses.length,
        success: results.length,
        failed: failed.length,
        results: results,
        failedAddresses: failed
    });
});

// Endpoint: geocode batch con streaming (Server-Sent Events)
app.post('/api/geocode/batch-stream', async (req, res) => {
    const { addresses } = req.body;

    if (!addresses || !Array.isArray(addresses)) {
        return res.status(400).json({ error: 'Array di indirizzi mancante' });
    }

    // Setup SSE
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const results = [];
    const failed = [];
    let completed = 0;

    for (const item of addresses) {
        const result = await geocodeAddress(item.address);

        if (result) {
            const resultData = {
                address: item.address,
                weight: item.weight,
                coordinates: [result.lon, result.lat],
                display_name: result.display_name
            };
            results.push(resultData);

            // Invia risultato al client
            res.write(`data: ${JSON.stringify({ type: 'result', result: resultData })}\n\n`);
        } else {
            console.warn(`Geocoding fallito per: ${item.address}`);
            failed.push(item.address);
        }

        completed++;

        // Invia progresso al client
        res.write(`data: ${JSON.stringify({
            type: 'progress',
            completed: completed,
            failed: failed.length,
            total: addresses.length,
            failedAddresses: failed
        })}\n\n`);
    }

    // Invia messaggio di completamento
    res.write(`data: ${JSON.stringify({
        type: 'complete',
        total: addresses.length,
        success: results.length,
        failed: failed.length,
        failedAddresses: failed
    })}\n\n`);

    res.end();
});

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', cache_size: geocodeCache.size });
});

app.listen(PORT, () => {
    console.log(`Geocoding backend in ascolto su http://localhost:${PORT}`);
});
