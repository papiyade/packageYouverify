// src/youverify-module.js
(function (global) {
  /**
   * Configuration globale du module
   */
  const CONFIG = {
    merchantKey: "68e9989ac4565b91106f066c", // ta clé publique Youverify
    sandbox: false,
    dev: false,
    vFormParticulier: "6911f3b9777c5d616eda6099", // ID du vForm KYC
    vFormEntreprise: "691462a8e0355d71d1101d9f", // ID du vForm KYB
  };

  /**
   * Thème visuel
   */
  const THEME = {
    greetingParticulier: "Bonjour ! Vérifions ton identité.",
    greetingEntreprise: "Bienvenue ! Vérifions ton entreprise.",
    actionText: "Commencer la vérification",
    buttonBackgroundColor: "#046B8A",
    buttonTextColor: "#FFFFFF",
    primaryColor: "#046B8A",
  };

  /**
   * Fonction principale de lancement du bon vForm
   */
  function lancerVerification(typeCompte, personalInformation = {}) {
    if (!global.YouverifySDK || !global.YouverifySDK.vForm) {
      alert("⚠️ Youverify SDK non chargé !");
      return;
    }

    let vFormId;
    let greeting;

    if (typeCompte === "particulier") {
      vFormId = CONFIG.vFormParticulier;
      greeting = THEME.greetingParticulier;
    } else if (typeCompte === "entreprise") {
      vFormId = CONFIG.vFormEntreprise;
      greeting = THEME.greetingEntreprise;
    } else {
      alert("Type de compte invalide !");
      return;
    }

    const vForm = new YouverifySDK.vForm({
      vFormId,
      publicMerchantKey: CONFIG.merchantKey,
      sandboxEnvironment: CONFIG.sandbox,
      dev: CONFIG.dev,
      personalInformation,
      appearance: {
        greeting,
        actionText: THEME.actionText,
        buttonBackgroundColor: THEME.buttonBackgroundColor,
        buttonTextColor: THEME.buttonTextColor,
        primaryColor: THEME.primaryColor,
      },
      onSuccess: (data) => {
        console.log("✅ Vérification réussie :", data);
        alert("Vérification réussie !");
      },
      onClose: () => {
        console.warn("❌ Formulaire fermé sans validation.");
      },
      onFailure: (err) => {
        console.error("Erreur :", err);
        alert("Erreur de vérification !");
      },
    });

    vForm.initialize();
    vForm.start();
  }

  /**
   * API publique du module
   */
  global.YouverifyModule = {
    start: lancerVerification,
  };
})(window);
