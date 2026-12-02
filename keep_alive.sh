#!/bin/bash

# Script per mantenere aperto il codespace
# Stampa l'ora ogni 5 minuti e esegue attività leggere per evitare disconnessioni

echo "🔄 Script di keep-alive avviato"
echo "Stamperà l'ora ogni 5 minuti..."
echo "---"

while true; do
    # Stampa l'ora attuale in formato leggibile
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] Codespace attivo ✓"
    
    # Piccola attività per mantenere il sistema sveglio
    # (esegue un comando leggero)
    uptime > /dev/null 2>&1
    
    # Attende 5 minuti (300 secondi)
    sleep 300
done
