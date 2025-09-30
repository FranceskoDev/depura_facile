// DEPURA FACILE - Form Logic
// Gestione completa del form progressivo

/**
 * Inizializza il form progressivo con validazione e navigazione
 */
function initializeProgressiveForm() {
  const form = document.getElementById("progressive-form");
  if (!form) {
    return;
  }

  const steps = Array.from(form.querySelectorAll(".form-step"));
  const progressBar = document.querySelector(".progress-bar");
  const progressPercentage = document.querySelector(".progress-percentage");

  // Controlli di sicurezza
  if (!progressBar || !progressPercentage) {
    return;
  }

  let currentStep = 0;
  const totalSteps = steps.length;

  /**
   * Aggiorna la vista del form mostrando lo step corrente
   */
  function updateFormView() {
    if (!progressBar || !progressPercentage) {
      return;
    }

    steps.forEach((step, index) => {
      step.classList.toggle("active-step", index === currentStep);
    });

    // Calcola il numero di step con una risposta selezionata
    const completedSteps = steps.filter((step) =>
      step.querySelector('input[type="radio"]:checked')
    ).length;

    const progress = totalSteps > 1 ? (completedSteps / totalSteps) * 100 : 0;
    progressBar.style.width = `${progress}%`;
    progressPercentage.textContent = `${Math.round(progress)}%`;
  }

  /**
   * Verifica se lo step corrente ha una risposta valida
   */
  function isCurrentStepValid() {
    const currentStepElement = steps[currentStep];
    if (!currentStepElement) return false;

    const radioButtons = currentStepElement.querySelectorAll(
      'input[type="radio"]'
    );
    return Array.from(radioButtons).some((radio) => radio.checked);
  }

  /**
   * Mostra il messaggio di validazione
   */
  function showValidationMessage() {
    // Rimuovi messaggio esistente se presente
    hideValidationMessage();

    const currentStepElement = steps[currentStep];
    if (!currentStepElement) return;

    // Crea il messaggio di validazione
    const validationMessage = document.createElement("div");
    validationMessage.className = "validation-message";
    validationMessage.textContent = "DOMANDA OBBLIGATORIA";

    // Aggiungi il messaggio alla fine dello step corrente
    currentStepElement.appendChild(validationMessage);

    // Aggiungi animazione di entrata
    setTimeout(() => {
      validationMessage.classList.add("show");
    }, 10);
  }

  /**
   * Nasconde il messaggio di validazione
   */
  function hideValidationMessage() {
    const existingMessage = form.querySelector(".validation-message");
    if (existingMessage) {
      existingMessage.remove();
    }
  }

  /**
   * Avanza al prossimo step con validazione
   */
  function goToNextStep() {
    // Verifica se la domanda corrente è stata risposta
    if (!isCurrentStepValid()) {
      showValidationMessage();
      return;
    }

    if (currentStep < totalSteps - 1) {
      currentStep++;
      updateFormView();
      updateArrowsState();
      hideValidationMessage(); // Nascondi il messaggio se presente
    } else {
      // Logica di invio del form
      updateFormView(); // Aggiorna la barra al 100%
      hideValidationMessage();
      handleFormCompletion();
    }
  }

  /**
   * Torna al step precedente
   */
  function goToPrevStep() {
    if (currentStep > 0) {
      currentStep--;
      updateFormView();
      updateArrowsState();
      hideValidationMessage(); // Nascondi eventuali messaggi di errore
    }
  }

  /**
   * Aggiorna lo stato delle frecce di navigazione (desktop e mobile)
   */
  function updateArrowsState() {
    const formSection = document.getElementById("form-section");

    // Frecce desktop
    const formNavPrevDesktop = formSection.querySelector(
      ".form-nav-prev.desktop-nav"
    );
    const formNavNextDesktop = formSection.querySelector(
      ".form-nav-next.desktop-nav"
    );

    // Frecce mobile
    const formNavPrevMobile = formSection.querySelector(
      ".form-nav-prev.mobile-nav"
    );
    const formNavNextMobile = formSection.querySelector(
      ".form-nav-next.mobile-nav"
    );

    // Aggiorna frecce desktop
    if (formNavPrevDesktop) {
      formNavPrevDesktop.disabled = currentStep === 0;
      formNavPrevDesktop.style.opacity = currentStep === 0 ? "0.3" : "1";
    }
    if (formNavNextDesktop) {
      formNavNextDesktop.disabled = currentStep === totalSteps - 1;
      formNavNextDesktop.style.opacity =
        currentStep === totalSteps - 1 ? "0.3" : "1";
    }

    // Aggiorna frecce mobile
    if (formNavPrevMobile) {
      formNavPrevMobile.disabled = currentStep === 0;
      formNavPrevMobile.style.opacity = currentStep === 0 ? "0.5" : "1";
    }
    if (formNavNextMobile) {
      formNavNextMobile.disabled = currentStep === totalSteps - 1;
      formNavNextMobile.style.opacity =
        currentStep === totalSteps - 1 ? "0.5" : "1";
    }
  }

  /**
   * Gestisce il completamento del form
   */
  function handleFormCompletion() {
    // Raccogli tutti i dati del form
    const formData = collectFormData();

    // Controlla le risposte alle domande di qualificazione
    if (
      (formData.step_1 && formData.step_1.value === "no") ||
      (formData.step_2 && formData.step_2.value === "no")
    ) {
      showRejectionMessage();
    } else {
      // Qui puoi aggiungere la logica per inviare i dati
      // Esempio: invio a un endpoint API, salvataggio locale, ecc.
      showCompletionMessage();
    }
  }

  /**
   * Raccoglie tutti i dati del form
   */
  function collectFormData() {
    const data = {};

    steps.forEach((step, index) => {
      const radioButtons = step.querySelectorAll('input[type="radio"]');
      radioButtons.forEach((radio) => {
        if (radio.checked) {
          data[`step_${index + 1}`] = {
            name: radio.name,
            value: radio.value,
            question: step.querySelector(".form-question").textContent,
          };
        }
      });
    });

    return data;
  }

  /**
   * Mostra messaggio di completamento
   */
  function showCompletionMessage() {
    const formContainer = document.querySelector(".form-container");
    const contactFormContainer = document.getElementById(
      "contact-form-container"
    );
    const progressBarContainer = document.querySelector(
      ".progress-bar-container"
    );
    const mainTitle = document.querySelector(".form-section h2");
    const formSection = document.getElementById("form-section");

    // Seleziona tutte le sezioni da nascondere
    const sectionsToHide = document.querySelectorAll(
      ".top-section, #lifestyle-section, .osmosis-section, .verification-section, .stats-section"
    );

    // Nascondi le altre sezioni con una transizione
    sectionsToHide.forEach((section) => {
      section.style.transition = "opacity 0.5s ease";
      section.style.opacity = "0";
      setTimeout(() => {
        section.style.display = "none";
      }, 500);
    });

    // Nascondi gli elementi del quiz
    if (formContainer) formContainer.style.display = "none";
    if (progressBarContainer) progressBarContainer.style.display = "none";
    if (mainTitle) mainTitle.style.display = "none";

    // Nascondi anche la navigazione mobile
    const mobileNavigation = document.querySelector(".mobile-navigation");
    if (mobileNavigation) mobileNavigation.style.display = "none";

    // Espandi la sezione del form per occupare tutta la pagina
    if (formSection) {
      formSection.style.minHeight = "100vh";
      formSection.style.background =
        "linear-gradient(to bottom, #e0f7fa 0%, #b2ebf2 100%)"; // Sfondo più pulito
      formSection.classList.add("full-screen-mobile");
    }

    // Mostra il form di contatto finale
    if (contactFormContainer) {
      contactFormContainer.style.display = "flex"; // Rende visibile nel layout
      contactFormContainer.classList.remove("hidden");
      setTimeout(() => {
        contactFormContainer.classList.add("visible");
        window.scrollTo(0, 0); // Forza lo scroll all'inizio della pagina
      }, 10); // Delay per attivare la transizione
    }

    // Aggiungi la logica per il nuovo form
    initializeFinalForm();
  }

  /**
   * Mostra messaggio di non idoneità
   */
  function showRejectionMessage() {
    // Sostituisci il form con un messaggio di non idoneità
    const formContainer = form.parentElement;
    const rejectionMessage = document.createElement("div");
    rejectionMessage.className = "form-completion"; // Usa la stessa classe per lo stile
    rejectionMessage.innerHTML = `
      <div style="text-align: center; padding: 2rem;">
        <h3 style="color: #dc2626; margin-bottom: 1rem;">Ci dispiace non sei idoneo all'offerta</h3>
      </div>
    `;

    // Nascondi le frecce
    const arrows = formContainer.querySelectorAll(".form-nav-arrow");
    arrows.forEach((arrow) => (arrow.style.display = "none"));

    // Sostituisci il form
    form.replaceWith(rejectionMessage);
  }

  /**
   * Inizializza la logica e la validazione per il form di contatto finale
   */
  function initializeFinalForm() {
    const finalForm = document.getElementById("final-contact-form");
    if (!finalForm) return;

    const submitBtn = finalForm.querySelector(".submit-btn");
    const inputs = finalForm.querySelectorAll("input, select");

    // Funzione per controllare la validità del form
    function checkFormValidity() {
      const name = finalForm.querySelector("#name").value.trim();
      const surname = finalForm.querySelector("#surname").value.trim();
      const phone = finalForm.querySelector("#phone").value.trim();
      const province = finalForm.querySelector("#province").value;
      const city = finalForm.querySelector("#city").value.trim();
      const contactTime = finalForm.querySelector("#contact-time").value;
      const privacy = finalForm.querySelector("#privacy").checked;

      if (
        name &&
        surname &&
        phone &&
        province &&
        city &&
        contactTime &&
        privacy
      ) {
        submitBtn.disabled = false;
      } else {
        submitBtn.disabled = true;
      }
    }

    // Disabilita il pulsante all'inizio
    submitBtn.disabled = true;

    // Aggiungi event listener a tutti i campi per controllare la validità in tempo reale
    inputs.forEach((input) => {
      input.addEventListener("input", checkFormValidity);
      input.addEventListener("change", checkFormValidity);
    });

    finalForm.addEventListener("submit", function (e) {
      e.preventDefault();
      submitBtn.disabled = true;
      submitBtn.textContent = "Invio in corso...";

      // 1. Raccogli i dati del quiz
      const quizDataRaw = collectFormData();

      // 2. Raccogli i dati del form finale
      const name = finalForm.querySelector("#name").value.trim();
      const surname = finalForm.querySelector("#surname").value.trim();
      const phone = finalForm.querySelector("#phone").value.trim();
      const province = finalForm.querySelector("#province").value;
      const city = finalForm.querySelector("#city").value.trim();
      const contactTime = finalForm.querySelector("#contact-time").value;

      // 3. Struttura i dati per lo script di Google
      const dataToSend = {
        nome: name,
        cognome: surname,
        telefono: phone,
        provincia: province,
        citta: city,
        orarioContatto: contactTime,
        residenza: quizDataRaw.step_1 ? quizDataRaw.step_1.value : "",
        eta: quizDataRaw.step_2 ? quizDataRaw.step_2.value : "",
        numeroPersone: quizDataRaw.step_3 ? quizDataRaw.step_3.value : "",
        tipoAcqua: quizDataRaw.step_4 ? quizDataRaw.step_4.value : "",
        consumoBottiglie: quizDataRaw.step_5 ? quizDataRaw.step_5.value : "",
      };

      const scriptURL =
        "https://script.google.com/macros/s/AKfycbxlqJAfGRMXDK4JlieRHgc4yP9PZUbV3M3P0EdBgprCwl7HC52Y-aHkg8r6F8fxwlNE/exec";

      // 4. Invia i dati tramite un form invisibile per aggirare CORS
      const formData = new FormData();
      for (const key in dataToSend) {
        formData.append(key, dataToSend[key]);
      }

      fetch(scriptURL, {
        method: "POST",
        body: formData,
        mode: "no-cors",
      })
        .then(() => {
          // Traccia l'evento Lead di Meta Pixel
          if (typeof fbq === "function") {
            fbq("track", "Lead", { value: 0.0, currency: "EUR" });
          }
          // Traccia l'evento Lead di TikTok Pixel
          if (typeof ttq === "function") {
            ttq.track("SubmitForm", {
              content_type: "lead_form",
              content_name: "summer_2025_offer",
            });
          }
          finalForm.innerHTML = `<div style="text-align: center; padding: 2rem;"><h3 style="color: #28a745;">Grazie!</h3><p>I tuoi dati sono stati inviati con successo. Ti contatteremo presto!</p></div>`;
        })
        .catch((error) => {
          submitBtn.textContent = "Errore, riprova";
          submitBtn.disabled = false;
          alert(
            "Si è verificato un errore durante l'invio dei dati. Riprova più tardi."
          );
        });
    });
  }

  // Event listeners per le frecce di navigazione del form (desktop e mobile)
  const formSection = document.getElementById("form-section");
  const formNavPrevDesktop = formSection.querySelector(
    ".form-nav-prev.desktop-nav"
  );
  const formNavNextDesktop = formSection.querySelector(
    ".form-nav-next.desktop-nav"
  );
  const formNavPrevMobile = formSection.querySelector(
    ".form-nav-prev.mobile-nav"
  );
  const formNavNextMobile = formSection.querySelector(
    ".form-nav-next.mobile-nav"
  );

  // Frecce desktop
  if (formNavPrevDesktop) {
    formNavPrevDesktop.addEventListener("click", () => {
      goToPrevStep();
    });
  }

  if (formNavNextDesktop) {
    formNavNextDesktop.addEventListener("click", () => {
      goToNextStep();
    });
  }

  // Frecce mobile
  if (formNavPrevMobile) {
    formNavPrevMobile.addEventListener("click", () => {
      goToPrevStep();
    });
  }

  if (formNavNextMobile) {
    formNavNextMobile.addEventListener("click", () => {
      goToNextStep();
    });
  }

  // Aggiungi event listeners per l'avanzamento automatico sui radio button
  steps.forEach((step, stepIndex) => {
    const radioButtons = step.querySelectorAll('input[type="radio"]');
    radioButtons.forEach((radio) => {
      radio.addEventListener("change", () => {
        if (radio.checked && stepIndex === currentStep) {
          // Nascondi il messaggio di validazione se presente
          hideValidationMessage();
          // Aggiorna la progress bar immediatamente dopo la selezione
          updateFormView();
          // Aggiungi un piccolo delay per permettere all'utente di vedere la selezione
          setTimeout(() => {
            goToNextStep();
          }, 500);
        }
      });
    });
  });

  // Nascondi il messaggio quando l'utente seleziona una risposta
  steps.forEach((step, stepIndex) => {
    const radioButtons = step.querySelectorAll('input[type="radio"]');
    radioButtons.forEach((radio) => {
      radio.addEventListener("change", () => {
        if (stepIndex === currentStep) {
          hideValidationMessage();
        }
      });
    });
  });

  // Inizializza la vista
  updateFormView();
  updateArrowsState();

  // Ritorna un oggetto con metodi pubblici per controllo esterno se necessario
  return {
    getCurrentStep: () => currentStep,
    getTotalSteps: () => totalSteps,
    goToStep: (stepIndex) => {
      if (stepIndex >= 0 && stepIndex < totalSteps) {
        currentStep = stepIndex;
        updateFormView();
        updateArrowsState();
      }
    },
    getFormData: collectFormData,
    reset: () => {
      currentStep = 0;
      updateFormView();
      updateArrowsState();
      hideValidationMessage();
      // Reset tutti i radio buttons
      steps.forEach((step) => {
        const radioButtons = step.querySelectorAll('input[type="radio"]');
        radioButtons.forEach((radio) => (radio.checked = false));
      });
    },
  };
}

// Esporta la funzione per uso esterno se necessario
if (typeof module !== "undefined" && module.exports) {
  module.exports = { initializeProgressiveForm };
}
