# Geocoding Backend

Backend Node.js per geocodificare indirizzi usando Nominatim (OpenStreetMap).

## Setup

```bash
cd backend
npm install
```

## Avvio

```bash
npm start
```

Il server sarà disponibile su `http://localhost:3000`

## Endpoint

### POST /api/geocode
Geocodifica un singolo indirizzo.

**Body:**
```json
{
  "address": "Piazza Maggiore, Bologna"
}
```

**Response:**
```json
{
  "lon": 11.3426,
  "lat": 44.4949,
  "display_name": "Piazza Maggiore, Bologna, ..."
}
```

### POST /api/geocode/batch
Geocodifica array di indirizzi.

**Body:**
```json
{
  "addresses": [
    { "address": "Piazza Maggiore, Bologna", "weight": 12 },
    { "address": "Via Rizzoli, Bologna", "weight": 18 }
  ]
}
```

**Response:**
```json
{
  "total": 2,
  "success": 2,
  "results": [
    {
      "address": "Piazza Maggiore, Bologna",
      "weight": 12,
      "coordinates": [11.3426, 44.4949],
      "display_name": "..."
    }
  ]
}
```

### GET /health
Health check del servizio.

## Features

- ✅ Cache in-memory per evitare richieste duplicate
- ✅ Rate limiting automatico (1 req/sec per Nominatim)
- ✅ CORS abilitato
- ✅ Batch geocoding
