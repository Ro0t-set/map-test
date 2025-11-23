# Nominatim Locale - Solo Italia

Setup per Nominatim self-hosted con dati solo dell'Italia.

## Vantaggi
- ✅ Nessun rate limit (self-hosted)
- ✅ Setup semplice (un solo container)
- ✅ Import automatico dei dati
- ✅ API standard Nominatim
- ✅ Aggiornamenti automatici dei dati

## Setup

### Primo Avvio

```bash
cd nominatim
docker-compose -f docker-compose.nominatim.yml up -d
```

**IMPORTANTE**: Il primo avvio scaricherà i dati Italia (~1.2GB) e li importerà nel database PostgreSQL. Questo processo richiede **30-60 minuti** e usa molta RAM/CPU.

### Monitoraggio Import

```bash
# Guarda i log per seguire il progresso
docker logs -f nominatim

# Cerca messaggi come:
# "Done 0 in 0 @ 0.000 per second - FINISHED"
```

### Quando è Pronto?

Il servizio è pronto quando nei log vedi:
```
Done 0 in 0 @ 0.000 per second - FINISHED
```

Oppure puoi testare l'API:
```bash
curl "http://localhost:8081/search?q=Bologna&format=json"
```

## Utilizzo API

### Ricerca Indirizzo (Search)

```bash
curl "http://localhost:8081/search?q=Piazza+Maggiore+Bologna&format=json&limit=1"
```

Risposta:
```json
[
  {
    "place_id": 123456,
    "licence": "Data © OpenStreetMap contributors, ODbL 1.0",
    "lat": "44.4938",
    "lon": "11.3428",
    "display_name": "Piazza Maggiore, Bologna, Italia",
    "boundingbox": ["44.493", "44.495", "11.342", "11.344"]
  }
]
```

### Reverse Geocoding

```bash
curl "http://localhost:8081/reverse?lat=44.4938&lon=11.3428&format=json"
```

### Autocomplete

```bash
curl "http://localhost:8081/search?q=Via+Rizzoli&format=json&limit=5"
```

## Integrazione Backend

Il backend Node.js userà Nominatim locale invece del servizio pubblico:

```javascript
// URL Nominatim locale
const NOMINATIM_URL = 'http://nominatim:8080';

// Nessun rate limiting necessario (è locale!)
```

## Requisiti Sistema

- **RAM**: Minimo 4GB disponibili (8GB raccomandati)
- **Disco**: ~15GB per database Italia
- **CPU**: 2+ cores raccomandati
- **Tempo**: 30-60 minuti per primo import

## Comandi Utili

```bash
# Avvia Nominatim
docker-compose -f docker-compose.nominatim.yml up -d

# Logs in tempo reale
docker logs -f nominatim

# Stop Nominatim
docker-compose -f docker-compose.nominatim.yml stop

# Riavvia Nominatim
docker-compose -f docker-compose.nominatim.yml restart

# Rimuovi tutto (dati inclusi)
docker-compose -f docker-compose.nominatim.yml down -v

# Verifica stato
docker-compose -f docker-compose.nominatim.yml ps
```

## Aggiornamento Dati

Nominatim si aggiorna automaticamente con i dati più recenti da Geofabrik (configurato con `REPLICATION_URL`).

Per forzare un re-import completo:
```bash
# Ferma e rimuovi tutto
docker-compose -f docker-compose.nominatim.yml down -v

# Riavvia (scaricherà dati freschi)
docker-compose -f docker-compose.nominatim.yml up -d
```

## Troubleshooting

### Import bloccato o lento
- Assicurati di avere almeno 4GB RAM liberi
- L'import può usare molto CPU, è normale
- Controlla i logs: `docker logs -f nominatim`

### Errore "Out of memory"
```bash
# Aumenta shm_size in docker-compose.yml
shm_size: 2gb  # invece di 1gb
```

### API non risponde
```bash
# Verifica che il container sia running
docker ps | grep nominatim

# Controlla i logs per errori
docker logs nominatim
```

### Re-import da zero
```bash
# Rimuovi volumi e ricomincia
docker-compose -f docker-compose.nominatim.yml down -v
docker-compose -f docker-compose.nominatim.yml up -d
```

## Performance

Una volta importato, Nominatim locale è **molto veloce**:
- Ricerca: ~50-200ms
- Nessun rate limit
- Centinaia di richieste/secondo

Perfetto per il tuo caso d'uso con 118 indirizzi a Bologna!
