# Tecnologie e API Utilizzate

Questo documento elenca e descrive le tecnologie, i framework e le API del browser che alimentano la landing page "DEPURA FACILE".

## Tecnologie Principali

- **HTML5:** Utilizzato per la sua ricchezza semantica, garantendo che la struttura della pagina sia accessibile e facilmente interpretabile dai motori di ricerca e dagli screen reader.

- **CSS3:** È il cuore dell'esperienza visiva. Le sue funzionalità avanzate sono state sfruttate ampiamente:

  - **Animazioni (`@keyframes`):** Utilizzate per creare tutti gli effetti dinamici, dalla pioggia alla nebbia, in modo performante e controllato.
  - **Layout Flessibile (Flexbox):** Impiegato per centrare e allineare facilmente gli elementi, in particolare il box dei contenuti.
  - **Design Responsivo (`@media` queries):** Fondamentale per adattare il layout, la tipografia e le animazioni a diverse dimensioni dello schermo, dai desktop ai dispositivi mobili.
  - **Glassmorphism (`backdrop-filter`):** Usato per creare l'elegante effetto di vetro smerigliato sul contenitore dei contenuti, un trend di design moderno.
  - **Proprietà Personalizzate (Variabili CSS):** Anche se non ampiamente utilizzate in questo progetto, sono una best practice per la manutenibilità degli stili.

- **JavaScript (ES6+):** Va oltre la semplice manipolazione del DOM per aggiungere logica avanzata e ottimizzazioni.

## API del Browser

Il progetto fa un uso intelligente di diverse API del browser per creare un'esperienza più ricca e consapevole del contesto dell'utente:

- **Page Visibility API (`document.hidden`):** Permette di rilevare se la pagina è attualmente visibile all'utente. Viene utilizzata per mettere in pausa le animazioni quando l'utente cambia tab, risparmiando preziose risorse di CPU e batteria.

- **Battery Status API (`navigator.getBattery()`):** Consente di accedere allo stato della batteria del dispositivo. Se il livello è basso, viene attivata una "modalità di risparmio energetico" che riduce o ferma le animazioni.

- **Vibration API (`navigator.vibrate()`):** Fornisce un feedback tattile (vibrazione) sui dispositivi che lo supportano. Viene utilizzata per migliorare l'esperienza utente al tocco del pulsante principale.

- **`window.matchMedia()`:** Utilizzata per rilevare le preferenze dell'utente a livello di sistema operativo, in particolare `prefers-reduced-motion` per disattivare le animazioni per motivi di accessibilità.

- **Connection API (`navigator.connection.saveData`):** Rileva se l'utente ha attivato la modalità "Risparmio Dati" nel browser, consentendo al sito di ridurre il consumo di dati disattivando le animazioni.
