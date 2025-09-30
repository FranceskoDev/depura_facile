# Struttura del Progetto

Questo documento descrive l'organizzazione dei file e delle cartelle nel progetto "DEPURA FACILE".

## Albero dei File

```
/
|-- Home.html       # File HTML principale della landing page. Contiene la struttura di base e il contenuto visibile.
|-- styles.css      # Foglio di stile principale. Contiene tutti gli stili per il layout, il design e le animazioni.
|-- script.js       # File JavaScript. Contiene tutta la logica per l'interattività, la gestione degli eventi e le ottimizzazioni avanzate.
|-- documentation/
    |-- README.md   # File principale della documentazione, che funge da indice.
    |-- structure.md  # Questo file, che descrive la struttura del progetto.
    |-- technologies.md # Descrive le tecnologie, i framework e le API utilizzate.
    |-- optimizations.md # Dettaglia le ottimizzazioni di performance e UX implementate.
```

## Descrizione dei File Principali

- **`Home.html`**: È il punto di ingresso dell'applicazione. La sua struttura è minimale e semantica, con un focus sulla `div.rain-scene` che contiene tutti gli elementi visivi. Include anche il CSS critico inlined per un caricamento rapido.

- **`styles.css`**: Qui risiede l'anima visiva del progetto. È organizzato per sezioni: stili di base, layout della scena, stili degli elementi animati (gocce, nebbia), stile del contenitore centrale (glassmorphism), e media query per il design responsivo e le ottimizzazioni.

- **`script.js`**: Questo file rende la pagina "intelligente". È strutturato in moduli funzionali (inizializzazione, gestione animazioni, interazioni, ottimizzazioni) per una facile manutenzione.
