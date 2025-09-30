// DEPURA FACILE - Landing Page JavaScript
// Gestione interazioni e funzionalità avanzate

document.addEventListener("DOMContentLoaded", function () {
  // Inizializzazione componenti
  initializeAnimations();
  initializeButtonInteractions();
  initializeResponsiveFeatures();
  initializePerformanceOptimizations();
  initializeCarousel();
  initializeProgressiveForm();
  initializeImageAlternation();

  // Form initialization is now handled by form/form-logic.js
});

/**
 * Gestione delle animazioni e controlli di performance
 */
function initializeAnimations() {
  // Ottimizzazione mobile: non inizializzare le animazioni pesanti su mobile
  const isMobile = window.innerWidth <= 768;
  if (isMobile) {
    return;
  }

  // Controllo per riduzione movimento se richiesto dall'utente
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  if (prefersReducedMotion.matches) {
    document.body.classList.add("reduced-motion");
  }

  // Listener per cambiamenti nelle preferenze
  prefersReducedMotion.addEventListener("change", function () {
    if (prefersReducedMotion.matches) {
      document.body.classList.add("reduced-motion");
    } else {
      document.body.classList.remove("reduced-motion");
    }
  });
}

/**
 * Gestione interazioni del pulsante principale
 */
function initializeButtonInteractions() {
  const premiumBtn = document.querySelector(".premium-btn");

  if (premiumBtn) {
    // Effetto click con feedback tattile
    premiumBtn.addEventListener("click", function (e) {
      handleButtonClick(e);
    });

    // Gestione focus per accessibilità
    premiumBtn.addEventListener("focus", function () {
      this.style.outline = "3px solid rgba(41, 182, 246, 0.5)";
    });

    premiumBtn.addEventListener("blur", function () {
      this.style.outline = "none";
    });

    // Gestione keyboard navigation
    premiumBtn.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleButtonClick(e);
      }
    });
  }
}

/**
 * Gestione del click del pulsante principale
 */
function handleButtonClick(event) {
  const button = event.target;

  // Effetto visivo di click
  button.style.transform = "translateY(-2px) scale(0.98)";

  // Feedback tattile per mobile
  if (navigator.vibrate) {
    navigator.vibrate(50); // Vibrazione di 50ms
  }

  setTimeout(() => {
    button.style.transform = "";
  }, 150);

  // Analytics tracking (da implementare con il servizio scelto)
  trackButtonClick("scopri_soluzioni");

  // Traccia l'evento Click di TikTok Pixel
  if (typeof ttq === "function") {
    ttq.track("ClickButton", {
      content_name: "scopri_offerta_cta",
    });
  }

  // Scroll fluido alla sezione del form
  const formSection = document.getElementById("form-section");
  if (formSection) {
    formSection.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

/**
 * Funzionalità responsive e ottimizzazioni mobile
 */
function initializeResponsiveFeatures() {
  // Gestione orientamento dispositivo
  window.addEventListener("orientationchange", function () {
    setTimeout(adjustForOrientation, 100);
  });

  // Gestione resize finestra
  let resizeTimeout;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(handleResize, 250);
  });

  // Controllo iniziale
  adjustForOrientation();
}

/**
 * Adattamento per orientamento dispositivo
 */
function adjustForOrientation() {
  const isMobile = window.innerWidth <= 768;
  const isLandscape = window.innerWidth > window.innerHeight;

  if (isMobile && isLandscape) {
    document.body.classList.add("mobile-landscape");
  } else {
    document.body.classList.remove("mobile-landscape");
  }
}

/**
 * Gestione resize finestra
 */
function handleResize() {
  const isMobile = window.innerWidth <= 768;
  // Ricalcolo dimensioni per animazioni responsive
  const summerScene = document.querySelector(".summer-scene");
  if (summerScene) {
    if (!isMobile) {
      summerScene.style.height = window.innerHeight + "px";
    } else {
      summerScene.style.height = "auto";
    }
  }
}

/**
 * Ottimizzazioni performance
 */
function initializePerformanceOptimizations() {
  // Pausa animazioni quando la tab non è visibile
  document.addEventListener("visibilitychange", function () {
    const summerScene = document.querySelector(".summer-scene");

    if (summerScene) {
      if (document.hidden) {
        summerScene.style.animationPlayState = "paused";
        pauseAllAnimations();
      } else {
        summerScene.style.animationPlayState = "running";
        resumeAllAnimations();
      }
    }
  });

  // Rilevamento modalità Risparmio Dati
  if (navigator.connection && navigator.connection.saveData) {
    document.body.classList.add("reduced-motion");
  }

  // Controllo batteria per dispositivi mobili
  if ("getBattery" in navigator) {
    navigator.getBattery().then(function (battery) {
      if (battery.level < 0.2) {
        enablePowerSaveMode();
      }

      battery.addEventListener("levelchange", function () {
        if (battery.level < 0.2) {
          enablePowerSaveMode();
        } else {
          disablePowerSaveMode();
        }
      });
    });
  }
}

/**
 * Pausa tutte le animazioni
 */
function pauseAllAnimations() {
  const animatedElements = document.querySelectorAll(".sun-effect");
  animatedElements.forEach((element) => {
    element.style.animationPlayState = "paused";
  });
}

/**
 * Riprende tutte le animazioni
 */
function resumeAllAnimations() {
  const animatedElements = document.querySelectorAll(".sun-effect");
  animatedElements.forEach((element) => {
    element.style.animationPlayState = "running";
  });
}

/**
 * Modalità risparmio energetico
 */
function enablePowerSaveMode() {
  document.body.classList.add("power-save-mode");
}

/**
 * Disabilita modalità risparmio energetico
 */
function disablePowerSaveMode() {
  document.body.classList.remove("power-save-mode");
}

/**
 * Tracking analytics (placeholder)
 */
function trackButtonClick(action) {
  // Implementare con il servizio analytics scelto
  // Esempi:
  // Google Analytics 4
  // gtag('event', 'click', {
  //     event_category: 'engagement',
  //     event_label: action
  // });
  // Facebook Pixel
  // fbq('track', 'Lead', {
  //     content_name: action
  // });
}

/**
 * Utility: Controllo supporto funzionalità
 */
function checkBrowserSupport() {
  const features = {
    backdropFilter: CSS.supports("backdrop-filter", "blur(10px)"),
    customProperties: CSS.supports("color", "var(--test)"),
    grid: CSS.supports("display", "grid"),
    flexbox: CSS.supports("display", "flex"),
  };

  return features;
}

/**
 * Gestione errori globali
 */
window.addEventListener("error", function (e) {
  // Qui si può implementare il reporting degli errori
});

// Controllo supporto browser all'avvio
checkBrowserSupport();

function initializeCarousel() {
  const carousel = document.querySelector(
    "#lifestyle-section .carousel-container"
  );
  if (!carousel) {
    return;
  }

  const track = carousel.querySelector(".carousel-track");
  const slides = Array.from(track.children);
  const nextButton = carousel.querySelector(".carousel-btn-next");
  const prevButton = carousel.querySelector(".carousel-btn-prev");
  const viewport = carousel.querySelector(".carousel-viewport");
  const indicators = Array.from(document.querySelectorAll(".indicator"));

  if (!track || !slides.length || !nextButton || !prevButton || !viewport) {
    return;
  }

  let currentIndex = 0;
  let intervalId = null;
  let isInitialized = false;

  // Numero di slide reali (escludendo la clone)
  const realSlidesCount = slides.length - 1;

  const getSlideWidth = () => {
    const containerWidth = viewport.offsetWidth;
    const isMobile = window.innerWidth <= 768;
    return isMobile ? containerWidth : containerWidth / 3;
  };

  const updateIndicators = (activeIndex) => {
    if (indicators.length === 0) return;

    // Assicurati che l'indice sia nel range corretto per gli indicatori
    let indicatorIndex = activeIndex;
    if (activeIndex >= realSlidesCount) {
      indicatorIndex = 0; // Se siamo sulla slide clone, mostra il primo indicatore
    }

    indicators.forEach((indicator, index) => {
      indicator.classList.toggle("active", index === indicatorIndex);
    });
  };

  const moveToSlide = (slideIndex, withTransition = true) => {
    if (!isInitialized) return;

    const slideWidth = getSlideWidth();
    const translateX = slideWidth * slideIndex;

    // Gestisci la transizione
    track.style.transition = withTransition
      ? "transform 0.5s ease-in-out"
      : "none";
    track.style.transform = `translateX(-${translateX}px)`;
    currentIndex = slideIndex;

    // Aggiorna gli indicatori
    updateIndicators(slideIndex);
  };

  const goToSlide = (targetIndex) => {
    if (!isInitialized || targetIndex < 0 || targetIndex >= realSlidesCount)
      return;

    moveToSlide(targetIndex, true);
    startAutoplay(); // Riavvia autoplay
  };

  const moveToNextSlide = () => {
    if (!isInitialized) return;

    let nextIndex = currentIndex + 1;

    // Se siamo all'ultima slide reale, vai alla slide clone
    if (nextIndex >= slides.length) {
      nextIndex = realSlidesCount; // Vai alla slide clone (ultima)
    }

    moveToSlide(nextIndex, true);

    // Se abbiamo raggiunto la slide clone, dopo la transizione torna alla prima slide senza animazione
    if (nextIndex === realSlidesCount) {
      setTimeout(() => {
        moveToSlide(0, false); // Senza transizione
      }, 500); // Aspetta che finisca la transizione
    }
  };

  const moveToPrevSlide = () => {
    if (!isInitialized) return;

    let prevIndex = currentIndex - 1;

    // Se siamo alla prima slide, vai all'ultima slide reale
    if (prevIndex < 0) {
      prevIndex = realSlidesCount - 1;
    }

    moveToSlide(prevIndex, true);
  };

  const startAutoplay = () => {
    if (!isInitialized) return;

    stopAutoplay();
    intervalId = setInterval(() => {
      moveToNextSlide();
    }, 12000); // Cambiato da 8000 a 12000 (12 secondi)
  };

  const stopAutoplay = () => {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  };

  const initializeCarouselAfterLoad = () => {
    // Aspetta un momento per assicurarsi che tutto sia renderizzato
    setTimeout(() => {
      const slideWidth = getSlideWidth();
      if (slideWidth > 0) {
        isInitialized = true;
        moveToSlide(0, false); // Inizia dalla prima slide senza transizione
        startAutoplay();
      } else {
        setTimeout(initializeCarouselAfterLoad, 500);
      }
    }, 100);
  };

  // Event listeners per i pulsanti
  nextButton.addEventListener("click", (e) => {
    e.preventDefault();
    moveToNextSlide();
    startAutoplay(); // Riavvia autoplay
  });

  prevButton.addEventListener("click", (e) => {
    e.preventDefault();
    moveToPrevSlide();
    startAutoplay(); // Riavvia autoplay
  });

  // Event listeners per gli indicatori
  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", (e) => {
      e.preventDefault();
      goToSlide(index);
    });

    // Supporto navigazione da tastiera
    indicator.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        goToSlide(index);
      }
    });
  });

  // Pausa autoplay al hover
  carousel.addEventListener("mouseenter", () => {
    stopAutoplay();
  });

  carousel.addEventListener("mouseleave", () => {
    startAutoplay();
  });

  // Gestione resize
  let resizeTimeout;
  window.addEventListener("resize", () => {
    if (!isInitialized) return;

    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      moveToSlide(currentIndex, false); // Senza transizione durante resize
    }, 250);
  });

  // Inizializzazione
  if (document.readyState === "complete") {
    initializeCarouselAfterLoad();
  } else {
    window.addEventListener("load", initializeCarouselAfterLoad);
  }
}

/**
 * Alternanza automatica tra bicchiere.png e gif.gif ogni 8 secondi con transizione smooth
 */
function initializeImageAlternation() {
  const heroImage = document.querySelector(".image-content img");

  if (!heroImage) {
    return;
  }

  const image1 = "Images/bicchiere.png";
  const image2 = "Images/gif.gif";
  let isShowingFirstImage = true;

  // Alterna le immagini ogni 8 secondi con effetto fade
  setInterval(() => {
    // Fade out (dissolvenza in uscita)
    heroImage.style.opacity = "0";

    // Dopo la dissolvenza, cambia immagine e fade in
    setTimeout(() => {
      if (isShowingFirstImage) {
        heroImage.src = image2;
        heroImage.alt = "Animazione acqua";
      } else {
        heroImage.src = image1;
        heroImage.alt = "Bicchiere d'acqua fresca";
      }
      isShowingFirstImage = !isShowingFirstImage;

      // Fade in (dissolvenza in entrata)
      heroImage.style.opacity = "1";
    }, 1500); // Aspetta che finisca il fade out (1.5s = 1500ms)
  }, 8000); // 8000ms = 8 secondi
}
