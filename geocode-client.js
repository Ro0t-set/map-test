// Client per chiamare il backend di geocoding

const BACKEND_URL = 'http://localhost:3000';

// Geocode batch di indirizzi con progress callback in tempo reale
async function geocodeBatch(addresses, onProgress, onResult) {
    try {
        const response = await fetch(`${BACKEND_URL}/api/geocode/batch-stream`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ addresses })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let allResults = [];
        let failedAddresses = [];

        while (true) {
            const { done, value } = await reader.read();

            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop(); // Mantieni l'ultima riga incompleta nel buffer

            for (const line of lines) {
                if (line.trim().startsWith('data: ')) {
                    try {
                        const data = JSON.parse(line.substring(6));

                        if (data.type === 'progress') {
                            // Aggiorna progresso in tempo reale
                            if (onProgress) {
                                onProgress({
                                    total: addresses.length,
                                    completed: data.completed,
                                    failed: data.failed,
                                    failedAddresses: data.failedAddresses || []
                                });
                            }
                        } else if (data.type === 'result') {
                            // Aggiungi risultato
                            allResults.push(data.result);
                            // Notifica nuovo risultato per aggiornamento mappa in tempo reale
                            if (onResult) {
                                onResult(data.result);
                            }
                        } else if (data.type === 'complete') {
                            // Completato
                            failedAddresses = data.failedAddresses || [];
                        }
                    } catch (e) {
                        console.error('Errore parsing SSE:', e);
                    }
                }
            }
        }

        return allResults;
    } catch (error) {
        console.error('Errore chiamata backend:', error);
        return [];
    }
}

// Geocode singolo indirizzo
async function geocodeSingle(address) {
    try {
        const response = await fetch(`${BACKEND_URL}/api/geocode`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ address })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Errore chiamata backend:', error);
        return null;
    }
}
