# Guida all'Integrazione con Google Sheets

Questo documento descrive l'architettura e l'implementazione utilizzate per inviare i dati raccolti dal form della landing page a un foglio di calcolo di Google Sheets in modo sicuro e affidabile.

## 1. Obiettivo

L'obiettivo era creare un sistema per cui i dati inseriti dagli utenti nel modulo a più passaggi (quiz + form di contatto) venissero salvati automaticamente su un Google Sheet, per essere poi consultati da un operatore.

## 2. Architettura della Soluzione

Per motivi di sicurezza e per aggirare le restrizioni dei browser (CORS), non è possibile inviare dati direttamente da un sito web a Google Sheets. La soluzione implementata utilizza un intermediario sicuro: **Google Apps Script**.

Il flusso dei dati è il seguente:

1.  **Client (Sito Web)**: L'utente compila il form. Il codice JavaScript raccoglie tutti i dati (sia le risposte al quiz che i dati di contatto).
2.  **Invio (Fetch API)**: Al click sul pulsante di invio, il JavaScript del sito effettua una richiesta `POST` a un URL univoco e segreto.
3.  **Server (Google Apps Script)**: A questo URL risponde uno script ospitato su Google, collegato al foglio di calcolo. Questo script è l'unico autorizzato a scrivere sul Google Sheet.
4.  **Salvataggio (Google Sheet)**: Lo script riceve i dati, li formatta correttamente e li aggiunge come una nuova riga nel foglio di calcolo designato.

Questo approccio garantisce che le credenziali di accesso al Google Sheet non siano mai esposte pubblicamente sul sito web.

## 3. Implementazione Client-Side (Codice del Sito)

Le modifiche principali sono state apportate ai file `Home.html`, `form/form-styles.css`, and `form/form-logic.js`.

### `Home.html`

È stata aggiunta una nuova sezione nascosta (`<div id="contact-form-container" class="hidden">`) che contiene la struttura per il form di contatto finale. Questo form viene mostrato solo agli utenti che risultano idonei dopo aver completato il quiz iniziale.

### `form/form-styles.css`

Sono stati aggiunti gli stili per:

- Nascondere e mostrare il form di contatto finale con una transizione fluida.
- Definire il layout a due colonne (immagine + form) per i dispositivi desktop e un layout verticale per i dispositivi mobili.
- Rendere il pulsante di invio visivamente disabilitato (`opacity`, `cursor`) quando non tutti i campi sono stati compilati.

### `form/form-logic.js`

Questo file contiene il cuore della logica di invio.

1.  **Transizione dal Quiz al Form**: La funzione `showCompletionMessage` è stata modificata. Invece di mostrare un semplice messaggio, ora nasconde gli elementi del quiz e rende visibile il contenitore del form di contatto finale (`#contact-form-container`).

2.  **Validazione in Tempo Reale**: La funzione `initializeFinalForm` è stata potenziata. Ora:

    - Disabilita il pulsante di invio all'inizio.
    - Aggiunge un `event listener` a tutti i campi del form (`input`, `select`).
    - Ad ogni modifica, la funzione `checkFormValidity` controlla se tutti i campi sono stati compilati (incluso il check della privacy).
    - Il pulsante di invio (`submitBtn.disabled`) viene abilitato solo quando tutte le condizioni sono soddisfatte.

3.  **Raccolta e Invio Dati**: Al momento del `submit`:
    - Vengono raccolti i dati sia dal quiz (tramite `collectFormData()`) sia dal form di contatto.
    - Questi dati vengono combinati in un unico oggetto (`dataToSend`) con chiavi che corrispondono ai nomi attesi dallo script di Google.
    - Viene utilizzato il metodo `fetch` per inviare i dati. Per superare le restrizioni CORS in modo affidabile, i dati vengono inviati come `FormData`, un formato che simula l'invio di un form standard.
    - Dopo l'invio, il form viene sostituito da un messaggio di successo per confermare all'utente che l'operazione è andata a buon fine.

## 4. Implementazione Server-Side (Google Apps Script)

Questa è la parte che risiede su Google e gestisce la scrittura dei dati.

### Codice dello Script (`doPost`)

Il seguente codice è stato distribuito come Web App:

```javascript
function doPost(e) {
  try {
    // I dati inviati da un FormData arrivano in e.parameter
    var data = e.parameter;

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];

    // Si prepara la riga rispettando l'ordine delle colonne nel foglio
    var newRow = [
      new Date(), // Data e ora attuali
      data.nome,
      data.cognome,
      data.telefono,
      data.provincia,
      data.citta,
      data.orarioContatto,
      data.residenza,
      data.eta,
      data.numeroPersone,
      data.tipoAcqua,
      data.consumoBottiglie,
    ];

    sheet.appendRow(newRow);

    return ContentService.createTextOutput(
      JSON.stringify({ result: "success" })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    Logger.log(error.toString());
    return ContentService.createTextOutput(
      JSON.stringify({ result: "error", message: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
```

### Funzionamento

- La funzione `doPost(e)` viene eseguita automaticamente ogni volta che lo script riceve una richiesta `POST`.
- `e.parameter` contiene tutti i dati inviati dal nostro form.
- Lo script apre il primo foglio (`getSheets()[0]`) del file Google Sheets a cui è collegato.
- Crea un array (`newRow`) con i dati ricevuti, assicurandosi che l'ordine corrisponda esattamente a quello delle colonne nel foglio.
- `sheet.appendRow(newRow)` aggiunge la nuova riga in fondo al foglio.

### Deployment

Perché lo script sia raggiungibile dal web, deve essere "distribuito". I passaggi chiave sono:

1.  Andare su `Distribuisci > Nuova distribuzione`.
2.  Selezionare il tipo **`App web`**.
3.  Configurare l'accesso a **`Chiunque`**.
4.  **Importante**: Dopo ogni modifica al codice, è necessario aggiornare la distribuzione (`Distribuisci > Gestisci distribuzioni > Modifica (✏️) > Nuova versione`) per rendere attive le modifiche.
