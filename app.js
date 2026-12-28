(() => {
  "use strict";

  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const themeToggle = document.getElementById("theme-toggle");
  const langToggle = document.getElementById("lang-toggle");
  const systemDarkMQ = window.matchMedia("(prefers-color-scheme: dark)");

  function getStoredScheme() {
    try {
      const v = localStorage.getItem("color-scheme");
      return v === "light" || v === "dark" ? v : null;
    } catch (_) {
      return null;
    }
  }

  function applySchemeMeta(value) {
    if (metaScheme) {
      metaScheme.content = value ?? "light dark";
    }
  }

  function getRenderedScheme() {
    return getStoredScheme() ?? (systemDarkMQ.matches ? "dark" : "light");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = getRenderedScheme();
      const target = current === "dark" ? "light" : "dark";
      const system = systemDarkMQ.matches ? "dark" : "light";

      try {
        if (target === system) {
          localStorage.removeItem("color-scheme");
          applySchemeMeta(null);
        } else {
          localStorage.setItem("color-scheme", target);
          applySchemeMeta(target);
        }
      } catch (_) {
        applySchemeMeta(target === system ? null : target);
      }
    });
  }

  window.addEventListener("storage", (e) => {
    if (e.key === "color-scheme") {
      applySchemeMeta(getStoredScheme());
    }
  });

  // Bilingual EN / FR dictionary
  const I18N = {
    fr: {
      skip_link: "Aller au contenu principal",
      nav_projects: "Projets",
      nav_simulator: "Démo SEC1–SEC9",
      nav_experience: "Parcours",
      nav_skills: "Compétences",
      nav_contact: "Contact",
      hero_status: "Disponible PFE · Fév – Juin 2027 · Tunis / Hybride",
      hero_subtitle: "Élève ingénieur en Télécommunications (IoSys) à ESPRIT : pipelines Edge AI, agents LLM et vocaux, systèmes IoT sécurisés et APIs cloud conteneurisées.",
      badge_rank: "Major de Promotion · ESPRIT IoSys (4e année)",
      cta_email: "Me contacter",
      cta_sim: "Simulateur interactif",
      metric_map: "mAP@0.5 · YOLOv8 (28 classes)",
      metric_cpu: "Charge CPU via VL53L0X ToF",
      metric_tools: "Outils LangGraph · ~2,5s latence",
      metric_sec: "Règles de sécurité & HITL",
      projects_title: "Projets sélectionnés",
      projects_desc: "Systèmes concrets mêlant matériel embarqué, vision quantifiée, agents LLM et développement web/mobile.",
      filter_all: "Tous",
      filter_ai: "IA & LLM",
      filter_edge: "Edge AI & IoT",
      filter_fullstack: "Full-Stack & Mobile",
      arch_toggle: "Architecture & détails techniques",
      p_visionaid_desc: "Assistant de navigation Edge AI pour malvoyants : Raspberry Pi 4 (VL53L0X ToF + YOLOv8 INT8 OpenVINO), agent vocal LangGraph à 15 outils (Whisper STT, VLM, Maps, gTTS) et application Android Kotlin avec double WebSocket et flux MJPEG.",
      p_serre_desc: "Prototype d'agriculture de précision combinant détection YOLOv8n (ONNX) du BER et de 10 maladies PlantVillage sur Raspberry Pi 4 (Flask + SQLite), nœud ESP32 via MQTT (Mosquitto) et 9 règles de sécurité fertigation calcium (SEC1–SEC9).",
      p_erp_desc: "Plateforme ERP scolaire MERN avec 6 tableaux de bord RBAC, moteur de calcul des bulletins tunisiens, présence rapide, suivi scolarité, chatbot parents IA et prédiction explicable du risque de décrochage.",
      p_ecom_desc: "Plateforme e-commerce B2C livrée en stage : API REST Laravel sécurisée JWT, interface React/TypeScript avec tableau de bord admin, schéma MySQL normalisé, tests Postman et Docker Compose.",
      p_warehouse_desc: "Microservice logistique affectant des trottinettes aux entrepôts via agrégation géospatiale MongoDB ($geoNear), documentation Swagger, rapports PDFKit et recommandations OpenAI.",
      p_pillbox_desc: "Application Android native de gestion de médicaments en Kotlin (MVVM), base Room (5 entités), scan code-barres CameraX, rappels AlarmManager, alertes d'interactions et synthèse vocale TTS.",
      sim_title: "Démo interactive du moteur de sécurité (SEC1–SEC9)",
      sim_desc: "Testez directement dans votre navigateur les règles de fertigation calcium du projet Serre Tomate Intelligente : ajustez les capteurs, activez l'arrêt d'urgence ou la validation humaine (SEC9) et lancez une détection BER.",
      sim_conf_label: "Confiance détection BER",
      sim_conf_hint: "Seuil minimal requis pour injecter du calcium : ≥ 75%",
      sim_tank_label: "Niveau du réservoir (SEC4)",
      sim_tank_hint: "Niveau minimal pour éviter la marche à sec : ≥ 20%",
      sim_estop: "Arrêt d'urgence actif",
      sim_hitl: "Validation manuelle requise",
      sim_trigger: "Déclencher détection BER",
      sim_approve: "Approuver l'injection (HITL)",
      sim_reset: "Réinitialiser",
      sim_stat_count: "Injections (24h)",
      sim_stat_cooldown: "Cooldown (SEC3)",
      sim_stat_duration: "Durée max (SEC1)",
      sim_log_title: "Journal de décision",
      exp_title: "Expérience",
      exp_esprit: "Conception de VisionAid : déclenchement matériel VL53L0X (I²C, −85% CPU), YOLOv8 INT8 OpenVINO (90,5% mAP@0.5, 28 classes) sur Raspberry Pi 4, agent vocal LangGraph (15 outils, Whisper STT) et app Android Kotlin en double WebSocket + MJPEG.",
      exp_neocortex: "Assistant IA de support client bilingue FR/AR : fine-tuning QLoRA de Mistral 7B sur 15K+ échantillons (ETL stratifié, nettoyage, évaluation) et API FastAPI avec cache TTL, suivi latence/coût, Docker et déploiement Google Cloud Run.",
      exp_hydra: "Livraison d'une plateforme e-commerce B2C : API REST Laravel, interface React + TypeScript, base MySQL normalisée, authentification JWT, panier persistant, tests Postman et Docker Compose.",
      edu_title: "Formation & Certifications",
      edu_esprit: "Option IoT, IA et Systèmes Embarqués. Major de promotion en 4e année (2025–2026). Cycle Préparatoire Intégré Maths/Physique/Info (2022–2024).",
      edu_bac: "Baccalauréat en Sciences Mathématiques.",
      edu_certs: "Architecture 5G (NSA/SA, SBA, eMBB/mMTC/URLLC), TCP/IP, routage, commutation, VLAN et fondamentaux sécurité réseau.",
      skills_title: "Compétences techniques",
      skill_ai: "IA & Computer Vision",
      skill_cloud: "Cloud, APIs & DevOps",
      skill_edge: "Embarqué, IoT & Réseaux",
      contact_title: "Échanger / Me contacter",
      contact_desc: "Je recherche activement un stage PFE de 4 à 6 mois (février – juin 2027) en IA appliquée, systèmes LLM/multi-agents, Edge AI ou ingénierie IoT.",
      footer_note: "Tunis, Tunisie · HTML sémantique, CSS moderne & JS natif",
    },
    en: {},
  };

  // Capture default English text from DOM
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    I18N.en[el.dataset.i18n] = el.textContent.trim();
  });

  function setLanguage(lang) {
    document.documentElement.lang = lang;
    const dict = I18N[lang] || I18N.en;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });
    if (langToggle) {
      langToggle.setAttribute(
        "aria-label",
        lang === "en" ? "Switch language to French" : "Passer la page en anglais"
      );
    }
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      setLanguage(document.documentElement.lang === "en" ? "fr" : "en");
    });
  }

  // Project category filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      projectCards.forEach((card) => {
        const cats = (card.dataset.categories || "").split(/\s+/);
        card.hidden = filter !== "all" && !cats.includes(filter);
      });
    });
  });

  // Native <dialog> lightbox + closedby fallback
  const lightbox = document.getElementById("lightbox");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");

  function openLightbox(trigger) {
    if (!lightbox || !lightboxImg) return;
    lightboxTitle.textContent = trigger.dataset.lightboxTitle || "Preview";
    lightboxImg.src = trigger.dataset.lightboxSrc;
    lightboxImg.alt = trigger.dataset.lightboxCaption || trigger.dataset.lightboxTitle || "";
    lightboxCaption.textContent = trigger.dataset.lightboxCaption || "";
    lightbox.showModal();
  }

  document.querySelectorAll("[data-lightbox-src]").forEach((el) => {
    el.addEventListener("click", () => openLightbox(el));
  });

  if (lightbox) {
    lightbox.addEventListener("close", () => {
      lightbox.returnValue = "";
    });

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      lightbox.addEventListener("pointerdown", (e) => {
        pressedOutside = outside(e, lightbox);
      });
      lightbox.addEventListener("pointerup", (e) => {
        if (pressedOutside && outside(e, lightbox)) lightbox.close();
      });
    }
  }

  // Interactive SEC1-SEC9 Calcium Fertigation Safety Simulator
  const confInput = document.getElementById("sim-conf");
  const confOut = document.getElementById("sim-conf-out");
  const tankInput = document.getElementById("sim-tank");
  const tankOut = document.getElementById("sim-tank-out");
  const estopInput = document.getElementById("sim-estop");
  const hitlInput = document.getElementById("sim-hitl");
  const triggerBtn = document.getElementById("sim-trigger");
  const approveBtn = document.getElementById("sim-approve");
  const resetBtn = document.getElementById("sim-reset");
  const resultBox = document.getElementById("sim-result");
  const countEl = document.getElementById("sim-count");
  const cooldownEl = document.getElementById("sim-cooldown");
  const logEl = document.getElementById("sim-log");

  const ruleEstop = document.getElementById("rule-estop");
  const ruleTank = document.getElementById("rule-tank");
  const ruleDaily = document.getElementById("rule-daily");
  const ruleCooldown = document.getElementById("rule-cooldown");
  const ruleHitl = document.getElementById("rule-hitl");

  const MAX_PER_DAY = 3;
  const MIN_TANK = 20;
  const BER_THRESHOLD = 75;
  const COOLDOWN_MS = 12 * 1000; // Compressed demo cooldown representing 4h in production

  const simState = {
    countToday: 0,
    cooldownUntil: 0,
    pendingHitl: false,
  };

  function addLog(message) {
    if (!logEl) return;
    const li = document.createElement("li");
    const ts = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    li.textContent = `[${ts}] ${message}`;
    logEl.prepend(li);
    while (logEl.children.length > 8) {
      logEl.removeChild(logEl.lastElementChild);
    }
  }

  function updateSimIndicators() {
    if (!confInput) return;
    const tank = Number(tankInput.value);
    const estop = estopInput.checked;
    const hitl = hitlInput.checked;
    const now = Date.now();
    const cooldownActive = now < simState.cooldownUntil;

    confOut.textContent = `${confInput.value}%`;
    tankOut.textContent = `${tank}%`;
    countEl.textContent = `${simState.countToday} / ${MAX_PER_DAY}`;
    cooldownEl.textContent = cooldownActive
      ? `${Math.ceil((simState.cooldownUntil - now) / 1000)}s (demo=4h)`
      : "Clear";

    ruleEstop.dataset.status = estop ? "blocked" : "ok";
    ruleTank.dataset.status = tank < MIN_TANK ? "blocked" : "ok";
    ruleDaily.dataset.status = simState.countToday >= MAX_PER_DAY ? "blocked" : "ok";
    ruleCooldown.dataset.status = cooldownActive ? "blocked" : "ok";
    ruleHitl.dataset.status = simState.pendingHitl ? "pending" : hitl ? "pending" : "ok";
    approveBtn.hidden = !simState.pendingHitl;
  }

  function setSimResult(state, text) {
    resultBox.dataset.state = state;
    resultBox.textContent = text;
    addLog(text);
  }

  function evaluateSafety() {
    const tank = Number(tankInput.value);
    const now = Date.now();
    if (estopInput.checked) {
      return { ok: false, state: "blocked", msg: "BLOCKED (SEC6/SEC7): Emergency stop is active." };
    }
    if (tank < MIN_TANK) {
      return { ok: false, state: "blocked", msg: `BLOCKED (SEC4): Reservoir too low (${tank}% < 20%).` };
    }
    if (simState.countToday >= MAX_PER_DAY) {
      return { ok: false, state: "blocked", msg: `BLOCKED (SEC2): Daily limit reached (${simState.countToday}/3).` };
    }
    if (now < simState.cooldownUntil) {
      const rem = Math.ceil((simState.cooldownUntil - now) / 1000);
      return { ok: false, state: "blocked", msg: `BLOCKED (SEC3): Cooldown active (${rem}s left in demo, 4h in production).` };
    }
    if (hitlInput.checked) {
      return { ok: false, state: "pending", msg: "PAUSED (SEC9 HITL): Manual approval required before calcium injection." };
    }
    return { ok: true, state: "ok", msg: "APPROVED: All SEC1–SEC9 rules passed. Injection scheduled (max 60s)." };
  }

  function executeInjection(sourceLabel) {
    simState.countToday += 1;
    simState.cooldownUntil = Date.now() + COOLDOWN_MS;
    simState.pendingHitl = false;
    setSimResult("ok", `${sourceLabel}: Calcium dosing triggered (60s max, dose #${simState.countToday}/3).`);
    updateSimIndicators();
  }

  if (confInput && triggerBtn) {
    [confInput, tankInput, estopInput, hitlInput].forEach((el) => {
      el.addEventListener("input", updateSimIndicators);
      el.addEventListener("change", updateSimIndicators);
    });

    triggerBtn.addEventListener("click", () => {
      const conf = Number(confInput.value);
      if (conf < BER_THRESHOLD) {
        simState.pendingHitl = false;
        setSimResult("idle", `Logged only: BER confidence ${conf}% is below the 75% action threshold.`);
        updateSimIndicators();
        return;
      }
      const check = evaluateSafety();
      if (check.ok) {
        executeInjection(`BER ${conf}%`);
      } else {
        simState.pendingHitl = check.state === "pending";
        setSimResult(check.state, check.msg);
        updateSimIndicators();
      }
    });

    approveBtn.addEventListener("click", () => {
      if (!simState.pendingHitl) return;
      if (estopInput.checked) {
        setSimResult("blocked", "BLOCKED (SEC6/SEC7): Emergency stop active — cannot approve.");
        updateSimIndicators();
        return;
      }
      if (Number(tankInput.value) < MIN_TANK) {
        setSimResult("blocked", "BLOCKED (SEC4): Reservoir below 20% — cannot approve.");
        updateSimIndicators();
        return;
      }
      executeInjection("HITL Approved");
    });

    resetBtn.addEventListener("click", () => {
      simState.countToday = 0;
      simState.cooldownUntil = 0;
      simState.pendingHitl = false;
      estopInput.checked = false;
      hitlInput.checked = false;
      tankInput.value = "72";
      confInput.value = "88";
      setSimResult("idle", "Demo reset — ready to evaluate SEC1–SEC9 rules.");
      updateSimIndicators();
    });

    updateSimIndicators();
    setInterval(updateSimIndicators, 1000);
  }
})();
