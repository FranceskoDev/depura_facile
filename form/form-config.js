// DEPURA FACILE - Form Configuration
// Configurazione delle domande e opzioni del form

/**
 * Configurazione delle domande del form
 * Ogni oggetto rappresenta uno step del form
 */
const FORM_CONFIG = {
  steps: [
    {
      id: 1,
      name: "region",
      question: "Sei residente in Umbria o nel Lazio?",
      type: "radio",
      required: true,
      options: [
        {
          value: "si",
          label: "Sì",
        },
        {
          value: "no",
          label: "No",
        },
      ],
    },
    {
      id: 2,
      name: "age",
      question: "Hai più di 25 anni?",
      type: "radio",
      required: true,
      options: [
        {
          value: "si",
          label: "Sì",
        },
        {
          value: "no",
          label: "No",
        },
      ],
    },
    {
      id: 3,
      name: "people",
      question: "Quante persone siete in casa?",
      type: "radio",
      required: true,
      options: [
        {
          value: "2",
          label: "2",
        },
        {
          value: "3",
          label: "3",
        },
        {
          value: "4+",
          label: "Da 4 in su",
        },
      ],
    },
    {
      id: 4,
      name: "water_type",
      question: "Bevi Acqua Naturale o Gassata?",
      type: "radio",
      required: true,
      options: [
        {
          value: "naturale",
          label: "Naturale",
        },
        {
          value: "gassata",
          label: "Gassata",
        },
        {
          value: "entrambe",
          label: "Entrambe",
        },
      ],
    },
    {
      id: 5,
      name: "bottles",
      question: "Quante bottiglie d’acqua consumi al giorno?",
      type: "radio",
      required: true,
      options: [
        {
          value: "1",
          label: "1 bottiglia",
        },
        {
          value: "2",
          label: "2 bottiglie",
        },
        {
          value: "3+",
          label: "Più di 3 bottiglie",
        },
      ],
    },
  ],

  // Configurazione della progress bar
  progressBar: {
    showPercentage: true,
    animationDuration: 400, // millisecondi
    showShineEffect: true,
  },

  // Configurazione della navigazione
  navigation: {
    autoAdvance: true,
    autoAdvanceDelay: 500, // millisecondi
    allowBackNavigation: true,
    showArrows: true,
  },

  // Configurazione della validazione
  validation: {
    showErrorMessage: true,
    errorMessage: "DOMANDA OBBLIGATORIA",
    errorMessageDuration: 3000, // millisecondi (0 = infinito)
    hideErrorOnSelection: true,
  },

  // Configurazione del completamento
  completion: {
    showCompletionMessage: true,
    completionTitle: "Grazie per aver completato il questionario!",
    completionMessage: "I tuoi dati sono stati registrati con successo.",
    completionSubMessage:
      "Ti contatteremo presto per fornirti maggiori informazioni sulla nostra offerta.",
    hideFormOnCompletion: true,
    hideArrowsOnCompletion: true,
  },

  // Configurazione per analytics/tracking
  tracking: {
    enabled: false,
    trackStepChanges: true,
    trackSelections: true,
    trackCompletion: true,
    trackValidationErrors: true,
  },
};

/**
 * Funzione per ottenere la configurazione del form
 */
function getFormConfig() {
  return FORM_CONFIG;
}

/**
 * Funzione per ottenere una specifica domanda per ID
 */
function getStepById(stepId) {
  return FORM_CONFIG.steps.find((step) => step.id === stepId);
}

/**
 * Funzione per ottenere il numero totale di step
 */
function getTotalSteps() {
  return FORM_CONFIG.steps.length;
}

/**
 * Funzione per validare la configurazione
 */
function validateFormConfig() {
  const errors = [];

  // Verifica che ci siano step
  if (!FORM_CONFIG.steps || FORM_CONFIG.steps.length === 0) {
    errors.push("Nessuno step configurato");
  }

  // Verifica ogni step
  FORM_CONFIG.steps.forEach((step, index) => {
    if (!step.id) {
      errors.push(`Step ${index + 1}: ID mancante`);
    }
    if (!step.name) {
      errors.push(`Step ${index + 1}: Nome mancante`);
    }
    if (!step.question) {
      errors.push(`Step ${index + 1}: Domanda mancante`);
    }
    if (!step.options || step.options.length === 0) {
      errors.push(`Step ${index + 1}: Opzioni mancanti`);
    }

    // Verifica opzioni
    if (step.options) {
      step.options.forEach((option, optionIndex) => {
        if (!option.value) {
          errors.push(
            `Step ${index + 1}, Opzione ${optionIndex + 1}: Valore mancante`
          );
        }
        if (!option.label) {
          errors.push(
            `Step ${index + 1}, Opzione ${optionIndex + 1}: Label mancante`
          );
        }
      });
    }
  });

  return {
    isValid: errors.length === 0,
    errors: errors,
  };
}

/**
 * Funzione per generare l'HTML del form basato sulla configurazione
 */
function generateFormHTML() {
  const config = getFormConfig();
  let html = "";

  config.steps.forEach((step, index) => {
    const isActive = index === 0 ? "active-step" : "";

    html += `
      <div class="form-step ${isActive}" data-step="${step.id}">
        <p class="form-question">${step.question}</p>
        <div class="radio-group">
    `;

    step.options.forEach((option) => {
      html += `
          <label>
            <input type="radio" name="${step.name}" value="${option.value}" />
            ${option.label}
          </label>
      `;
    });

    html += `
        </div>
      </div>
    `;
  });

  return html;
}

/**
 * Funzione per aggiornare la configurazione dinamicamente
 */
function updateFormConfig(newConfig) {
  // Merge della nuova configurazione con quella esistente
  Object.assign(FORM_CONFIG, newConfig);

  // Valida la nuova configurazione
  const validation = validateFormConfig();
  if (!validation.isValid) {
    console.warn("Configurazione form non valida:", validation.errors);
  }

  return validation;
}

// Esporta le funzioni per uso esterno
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    getFormConfig,
    getStepById,
    getTotalSteps,
    validateFormConfig,
    generateFormHTML,
    updateFormConfig,
    FORM_CONFIG,
  };
}

// Valida la configurazione all'avvio
document.addEventListener("DOMContentLoaded", function () {
  const validation = validateFormConfig();
  if (!validation.isValid) {
    console.error("Errori nella configurazione del form:", validation.errors);
  } else {
    console.log("Configurazione form validata con successo");
  }
});
