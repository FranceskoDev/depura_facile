# DEPURA FACILE - Form Module

Questo modulo contiene tutti i file dedicati alla gestione del form progressivo della landing page DEPURA FACILE.

## 📁 Struttura dei File

### `form-config.js`

**Configurazione del Form**

- Definisce le domande e le opzioni del form
- Configurazioni per progress bar, navigazione, validazione
- Funzioni di utilità per gestire la configurazione
- Validazione della configurazione
- Generazione dinamica dell'HTML

### `form-logic.js`

**Logica del Form**

- Gestione completa del form progressivo
- Navigazione tra gli step
- Validazione delle risposte
- Gestione della progress bar
- Animazioni e transizioni
- Raccolta e gestione dei dati
- Messaggio di completamento

### `form-styles.css`

**Stili del Form**

- Tutti gli stili CSS dedicati al form
- Design responsive per tutti i dispositivi
- Animazioni e transizioni
- Stili per validazione e messaggi di errore
- Media queries specifiche per il form

## 🚀 Come Funziona

### Inizializzazione

Il form viene inizializzato automaticamente quando la pagina si carica:

```javascript
// In form-logic.js
document.addEventListener("DOMContentLoaded", function () {
  initializeProgressiveForm();
});
```

### Configurazione

Le domande e le opzioni sono definite in `form-config.js`:

```javascript
const FORM_CONFIG = {
  steps: [
    {
      id: 1,
      name: "region",
      question: "Sei residente in Umbria o nel Lazio?",
      options: [...]
    }
  ]
};
```

### Validazione

Ogni step richiede una risposta prima di poter avanzare:

- Messaggio "DOMANDA OBBLIGATORIA" se non si risponde
- Validazione automatica prima dell'avanzamento
- Nascondimento automatico del messaggio di errore quando si seleziona una risposta

## 🎨 Caratteristiche

### Design Responsive

- **Desktop**: Form 600px con frecce esterne
- **Tablet**: Form 500px con frecce ottimizzate
- **Mobile Large**: Form adattivo con frecce interne
- **Mobile Medium**: Form compatto con touch area ottimizzata
- **Mobile Small**: Form minimale per schermi piccoli

### Navigazione

- **Frecce di navigazione**: Sinistra/Destra per navigare tra gli step
- **Avanzamento automatico**: Dopo la selezione di una risposta (500ms delay)
- **Validazione**: Blocco dell'avanzamento senza risposta
- **Progress bar**: Aggiornamento in tempo reale del progresso

### Animazioni

- **Transizioni fluide** tra gli step
- **Animazioni di entrata/uscita** per i messaggi di validazione
- **Effetti hover** su frecce e opzioni
- **Progress bar animata** con effetto shine

## 🔧 Personalizzazione

### Aggiungere una Domanda

1. Modifica `FORM_CONFIG.steps` in `form-config.js`
2. Aggiungi il nuovo step con id, name, question e options
3. Il sistema si adatterà automaticamente

### Modificare gli Stili

1. Modifica `form-styles.css` per cambiare l'aspetto
2. Usa le media queries esistenti per mantenere la responsività
3. Testa su tutti i dispositivi

### Cambiare la Logica

1. Modifica le funzioni in `form-logic.js`
2. Mantieni la struttura esistente per compatibilità
3. Testa tutte le funzionalità (navigazione, validazione, completamento)

## 📱 Breakpoint Responsive

| Dispositivo   | Larghezza  | Form Width        | Frecce  | Posizione Frecce |
| ------------- | ---------- | ----------------- | ------- | ---------------- |
| Desktop       | >1024px    | 600px             | 40x40px | -80px esterni    |
| Tablet        | 769-1024px | 500px             | 42x42px | -65px esterni    |
| Mobile Large  | 481-768px  | calc(100vw-180px) | 48x48px | 15px interni     |
| Mobile Medium | 361-480px  | calc(100vw-140px) | 44x44px | 12px interni     |
| Mobile Small  | 320-360px  | calc(100vw-110px) | 40x40px | 10px interni     |

## 🎯 API Pubblica

### Funzioni Disponibili

```javascript
// Ottenere la configurazione
const config = getFormConfig();

// Ottenere uno step specifico
const step = getStepById(2);

// Validare la configurazione
const validation = validateFormConfig();

// Generare HTML dinamicamente
const html = generateFormHTML();
```

### Controllo del Form

```javascript
// Il form restituisce un oggetto di controllo
const formController = initializeProgressiveForm();

// Metodi disponibili
formController.getCurrentStep(); // Step corrente
formController.getTotalSteps(); // Numero totale di step
formController.goToStep(1); // Vai a uno step specifico
formController.getFormData(); // Ottieni i dati del form
formController.reset(); // Reset del form
```

## 🔍 Debug e Logging

Il modulo include logging dettagliato per il debug:

- Inizializzazione del form
- Navigazione tra gli step
- Validazione delle risposte
- Aggiornamento della progress bar
- Gestione degli errori

Controlla la console del browser per i log dettagliati.

## 🚨 Note Importanti

1. **Ordine di caricamento**: I file devono essere caricati nell'ordine corretto:

   ```html
   <script src="form/form-config.js"></script>
   <script src="form/form-logic.js"></script>
   <script src="script.js"></script>
   ```

2. **Dipendenze CSS**: Assicurati che `form-styles.css` sia caricato dopo `styles.css`

3. **Compatibilità**: Il modulo è compatibile con tutti i browser moderni

4. **Performance**: Il form è ottimizzato per dispositivi mobili e connessioni lente

## 📈 Metriche e Analytics

Il modulo supporta il tracking delle interazioni:

- Cambio di step
- Selezioni delle risposte
- Errori di validazione
- Completamento del form

Configura `tracking.enabled = true` in `form-config.js` per abilitare il tracking.
