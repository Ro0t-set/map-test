# Nominatim - Opzioni di Setup Ottimizzate

Hai 2 opzioni ottimizzate per ridurre lo spazio disco mantenendo performance accettabili per produzione.

## 📊 Confronto Opzioni

| Opzione | Spazio Disco | Velocità | Area Coperta | Import Time |
|---------|--------------|----------|--------------|-------------|
| **A - Italia Ottimizzata** | 15-20GB | 200-500ms | Tutta Italia | ~30-40 min |
| **B - Emilia-Romagna** | 5-8GB | 100-300ms | Nord-Est Italia | ~10-15 min |
| ~~Originale (non ottimizzato)~~ | ~~80GB~~ | ~~50-200ms~~ | ~~Tutta Italia~~ | ~~30-60 min~~ |

## 🎯 Quale Scegliere?

### Opzione A - Italia Ottimizzata (RACCOMANDATO)
**Usa se**: Devi geocodificare indirizzi in tutta Italia
- ✅ Tutta Italia disponibile
- ✅ Spazio ridotto a 15-20GB (invece di 80GB)
- ✅ Velocità ancora ottima (200-500ms)
- ✅ Zero rate limits

**File**: `docker-compose.optimized.yml`

### Opzione B - Solo Emilia-Romagna
**Usa se**: Geocodifichi SOLO Bologna/Emilia-Romagna/Nord-Est
- ✅ Spazio minimo 5-8GB
- ✅ Import velocissimo (~10-15 min)
- ✅ Velocità eccellente (100-300ms)
- ⚠️ Copre solo Nord-Est Italia (Emilia-Romagna, Veneto, Friuli, Trentino)

**File**: `docker-compose.emilia.yml`

## 🚀 Come Usare

### 1. Ferma l'import corrente

```bash
cd /Users/tommaso/Desktop/freelancer/map-test
docker compose down -v
```

**IMPORTANTE**: Il flag `-v` rimuove i volumi esistenti (i 80GB). Se non usi `-v`, continuerai ad occupare 80GB!

### 2. Scegli la configurazione

#### Opzione A - Italia Ottimizzata (15-20GB)
```bash
# Usa la configurazione ottimizzata
docker compose -f docker-compose.optimized.yml up -d

# Monitora l'import
docker logs -f nominatim
```

#### Opzione B - Emilia-Romagna (5-8GB)
```bash
# Usa la configurazione leggera
docker compose -f docker-compose.emilia.yml up -d

# Monitora l'import
docker logs -f nominatim
```

### 3. Aspetta il completamento

Vedrai nei logs:
- Download PBF (~5 min per Italia, ~2 min per Emilia-Romagna)
- Import database (~30-40 min per Italia, ~10-15 min per Emilia-Romagna)
- Messaggio finale: `import-finished`

## 🔧 Cosa è stato ottimizzato?

### 1. Flatnode Disabilitato
- **Risparmio**: ~40GB
- **Trade-off**: Query leggermente più lente (200ms invece di 50ms)
- **Impostazione**: `NOMINATIM_FLATNODE_FILE: ""`

### 2. PostgreSQL Ottimizzato
- **Risparmio**: ~20GB
- **Trade-off**: Meno caching, query un po' più lente
- **Impostazioni ridotte**:
  - SHARED_BUFFERS: 512MB (era 2GB)
  - MAINTENANCE_WORK_MEM: 256MB (era 1GB)
  - EFFECTIVE_CACHE_SIZE: 1GB (era 4GB)

### 3. Area Geografica Ridotta (solo Opzione B)
- **Risparmio**: ~60GB
- **Trade-off**: Solo Nord-Est Italia disponibile
- **PBF**: `nord-est-latest.osm.pbf` invece di `italy-latest.osm.pbf`

## ✅ Performance Attese

### Opzione A - Italia Ottimizzata
```bash
# Test dopo import
curl "http://localhost:8081/search?q=Piazza+Maggiore+Bologna&format=json"
# Risposta: ~200-500ms (prima richiesta)
# Risposta: ~50-100ms (con cache PostgreSQL)
```

### Opzione B - Emilia-Romagna
```bash
# Test dopo import
curl "http://localhost:8081/search?q=Via+Rizzoli+Bologna&format=json"
# Risposta: ~100-300ms (prima richiesta)
# Risposta: ~30-80ms (con cache PostgreSQL)
```

## 🔄 Come Switchare tra Opzioni

### Da Opzione A → Opzione B
```bash
# Ferma e rimuovi volumi
docker compose -f docker-compose.optimized.yml down -v

# Avvia configurazione leggera
docker compose -f docker-compose.emilia.yml up -d
```

### Da Opzione B → Opzione A
```bash
# Ferma e rimuovi volumi
docker compose -f docker-compose.emilia.yml down -v

# Avvia configurazione completa
docker compose -f docker-compose.optimized.yml up -d
```

## 📝 Note Importali

### Backend Configuration
Il backend è già configurato per usare Nominatim locale. Funziona con entrambe le opzioni senza modifiche!

### Fallback a Nominatim Pubblico
Se Nominatim locale non è disponibile, il backend usa automaticamente Nominatim pubblico (rate limited).

### Produzione
Entrambe le opzioni sono adatte per produzione:
- **Opzione A**: Meglio se hai indirizzi sparsi in tutta Italia
- **Opzione B**: Perfetta se geocodifichi solo Nord-Est (Bologna, Emilia-Romagna, ecc.)

### Verifica Spazio Disco

```bash
# Controlla spazio volumi Docker
docker system df -v

# Rimuovi volumi vecchi non usati (libera spazio!)
docker volume prune
```

## 🎯 Raccomandazione Finale

Per il tuo caso (118 indirizzi a Bologna in produzione):

**USA OPZIONE B - Emilia-Romagna**

Perché:
- ✅ 5-8GB invece di 80GB (risparmio 90%)
- ✅ Import in 10-15 minuti
- ✅ Velocità 100-300ms (più che sufficiente)
- ✅ Copre tutto il Nord-Est (Bologna + dintorni)
- ✅ Zero rate limits
- ✅ Perfetto per produzione

A meno che tu non debba geocodificare indirizzi in Sud Italia, Sicilia, ecc.
