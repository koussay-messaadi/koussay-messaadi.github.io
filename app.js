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
    if (metaScheme) metaScheme.content = value ?? "light dark";
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = getStoredScheme() ?? (systemDarkMQ.matches ? "dark" : "light");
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
    if (e.key === "color-scheme") applySchemeMeta(getStoredScheme());
  });

  // Bilingual EN / FR dictionary
  const I18N = {
    fr: {
      skip_link: "Aller au contenu principal",
      nav_work: "Projets",
      nav_bench: "Banc",
      nav_logbook: "Parcours",
      nav_contact: "Contact",
      dossier_avail: "RECHERCHE PFE · FÉV–JUIN 2027",
      hero_eyebrow: "MOHAMED KOUSSAY BEN MESSADI — DOSSIER D’INGÉNIEUR",
      h1_a: "Je conçois de petites machines qui",
      h1_em: "voient, écoutent,",
      h1_b: "et tiennent même sans Wi-Fi.",
      hero_lead: "Élève ingénieur en 5e année Télécoms à ESPRIT (option IoSys, major en 4e année). J’optimise des modèles de vision sur Raspberry Pi, je câble des capteurs ESP32 en MQTT, et j’encadre des LLM par des règles déterministes.",
      cta_email: "Envoyer un mail ↗",
      cta_bench: "Tester le banc de sécurité ↓",
      work_title: "Travaux choisis",
      work_note: "2 études de cas · 4 entrées d’archive",
      lbl_problem: "Problème",
      lbl_approach: "Choix",
      lbl_reality: "Mesuré",
      va_problem: "Une canne blanche repère les trottoirs au sol, pas une camionnette garée ni un obstacle à hauteur de buste. Faire tourner YOLO en continu sur un Raspberry Pi 4 sature le CPU à ~70 % et vide la batterie.",
      va_approach: "Un capteur laser VL53L0X (I²C) joue le rôle de « réveil matériel » : l’inférence YOLO INT8 (OpenVINO) ne démarre qu’en dessous de 1,2 m. Les alertes partent en direct vers Android via WebSocket local sur le hotspot du téléphone, même hors ligne.",
      va_reality: "90,5 % mAP@0.5 (70,6 % mAP@0.5-95) sur 28 classes piétons après 96 epochs (8 265 images) · ~85 % de charge CPU en moins · ~2,5 s de latence vocale (Whisper local → LangGraph 15 outils → gTTS).",
      spec_toggle: "Voir le découpage spatial & la courbe PR",
      va_extra: "L’image (640 px) est divisée en trois tiers : Gauche (<213 px), Centre (213–426 px), Droite (>426 px). Les alertes utilisent QUEUE_FLUSH sous Android pour couper immédiatement toute parole secondaire.",
      fig01_cap: "Entraînement 96 epochs (pertes box/cls/dfl, P/R, mAP50 = 0,905). Cliquer pour agrandir.",
      sg_problem: "Un faux positif caméra ne doit jamais brûler une culture ni faire tourner une pompe à sec. La plupart des démos étudiantes relient directement l’IA au relais sans garde-fou.",
      sg_approach: "Séparation nette entre matériel temps réel (ESP32 C++ : DHT22, sol, HC-SR04, relais) et vision/supervision (Raspberry Pi 4 : Flask, SQLite, Mosquitto MQTT). Avec 1 photo toutes les 10 min, ONNX Runtime suffit sans calibration INT8.",
      sg_reality: "Neuf règles (SEC1–SEC9) gardent la pompe calcium : confiance BER ≥ 75 %, durée max 60 s, 3 doses/24 h, cooldown 4 h, réservoir ≥ 20 %, double arrêt d’urgence et validation humaine optionnelle (SEC9).",
      spec_toggle_sg: "Voir les autres captures du tableau de bord",
      sg_extra: "Un second modèle PlantVillage (10 maladies foliaires) émet des recommandations sans injection automatique. Mode simulateur inclus sans matériel.",
      fig02_cap: "Tableau de bord local LAN (Flask + SQLite + Mosquitto sur RPi 4). Cliquer pour agrandir.",
      ledger_title: "Index des archives (03–06)",
      filter_all: "Tous",
      filter_edge: "Edge & Mobile",
      filter_ai: "IA & Data",
      filter_systems: "Web",
      l_erp: "Plateforme MERN à 6 rôles RBAC, moteur de bulletins tunisiens, présence rapide, suivi scolarité, chatbot parents IA et score de décrochage explicable.",
      l_ecom: "Application e-commerce B2C livrée chez Hydra Net TN : API REST Laravel, frontend React/TypeScript, MySQL normalisé, JWT, tests Postman et Docker Compose.",
      l_ware: "Microservice logistique d’affectation de trottinettes par agrégation géospatiale MongoDB ($geoNear), doc Swagger, rapports PDFKit et conseils OpenAI.",
      l_pill: "App Android native de suivi de traitement : Kotlin MVVM, Room (5 entités), scan CameraX, rappels AlarmManager, alertes d’interactions et TTS.",
      bench_title: "Banc de test — Logique SEC1–SEC9",
      bench_note: "Portage direct navigateur de decision.py",
      bench_desc: "Console interactive reproduisant le moteur de sécurité calcium du cas 02. Faites descendre le réservoir sous 20 %, enclenchez l’arrêt d’urgence ou activez SEC9 (validation humaine) avant de déclencher une détection BER.",
      sim_conf_label: "Confiance BER (seuil ≥ 75 %)",
      sim_tank_label: "Niveau réservoir SEC4 (min 20 %)",
      sim_estop: "Arrêt d’urgence",
      sim_hitl: "Validation humaine",
      sim_trigger: "Déclencher BER",
      sim_approve: "Approuver dose (SEC9)",
      sim_reset: "Reset",
      sim_stat_count: "DOSES / 24H",
      sim_stat_cooldown: "COOLDOWN (SEC3)",
      logbook_title: "Journal de bord",
      exp_title: "Expériences",
      exp_esprit: "Développement de VisionAid : déclenchement VL53L0X I²C (−85 % CPU), YOLOv8 INT8 OpenVINO (90,5 % mAP@0.5), agent vocal LangGraph (15 outils, Whisper local), app Android Kotlin en double WebSocket + MJPEG.",
      exp_neocortex: "Assistant support client bilingue FR/AR : fine-tuning QLoRA de Mistral 7B sur 15K+ paires (ETL stratifié, nettoyage, évaluation) et API FastAPI avec cache TTL, logs latence/coût, Docker et Google Cloud Run.",
      exp_hydra: "Livraison d’une plateforme e-commerce B2C : API REST Laravel, interface React + TypeScript, base MySQL normalisée, auth JWT, panier persistant, tests Postman et Docker Compose.",
      edu_title: "Formation & Outils",
      edu_esprit: "Option IoT, IA & Systèmes Intelligents. Major de promotion en 4e année (2025–2026). Cycle préparatoire intégré (2022–2024).",
      edu_bac: "Baccalauréat Sciences Mathématiques.",
      edu_certs: "Architecture 5G (NSA/SA, SBA, URLLC/eMBB/mMTC), TCP/IP, routage, commutation, VLAN et sécurité réseau.",
      contact_title: "Ligne directe",
      contact_note: "AR (Natif) · FR (C1) · EN (C1)",
      contact_desc: "Je cherche un stage PFE de 4 à 6 mois dès février 2027, idéalement dans une équipe qui conçoit de vrais systèmes Edge AI, multi-agents ou embarqués qui vont au-delà du prototype.",
    },
    en: {},
  };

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

  // Ledger filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const ledgerRows = document.querySelectorAll(".ledger-row");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      ledgerRows.forEach((row) => {
        const cats = (row.dataset.categories || "").split(/\s+/);
        row.hidden = filter !== "all" && !cats.includes(filter);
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

  // SEC1-SEC9 Hardware Bench Simulator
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
  const COOLDOWN_MS = 12 * 1000;

  const simState = {
    countToday: 0,
    cooldownUntil: 0,
    pendingHitl: false,
  };

  function setLamp(el, status, word) {
    if (!el) return;
    el.dataset.status = status;
    const b = el.querySelector(".state-word");
    if (b) b.textContent = word;
  }

  function addLog(message) {
    if (!logEl) return;
    const li = document.createElement("li");
    const ts = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
    li.textContent = `${ts} > ${message}`;
    logEl.prepend(li);
    while (logEl.children.length > 7) {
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
      ? `${Math.ceil((simState.cooldownUntil - now) / 1000)}S (4H)`
      : "READY";

    setLamp(ruleEstop, estop ? "blocked" : "ok", estop ? "TRIP" : "PASS");
    setLamp(ruleTank, tank < MIN_TANK ? "blocked" : "ok", tank < MIN_TANK ? "TRIP" : "PASS");
    setLamp(ruleDaily, simState.countToday >= MAX_PER_DAY ? "blocked" : "ok", simState.countToday >= MAX_PER_DAY ? "TRIP" : "PASS");
    setLamp(ruleCooldown, cooldownActive ? "blocked" : "ok", cooldownActive ? "HOLD" : "PASS");
    setLamp(
      ruleHitl,
      simState.pendingHitl ? "pending" : hitl ? "pending" : "ok",
      simState.pendingHitl ? "WAIT" : hitl ? "ARMED" : "AUTO"
    );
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
    if (estopInput.checked) return { ok: false, state: "blocked", msg: "TRIP [SEC6/7]: Emergency stop latch engaged." };
    if (tank < MIN_TANK) return { ok: false, state: "blocked", msg: `TRIP [SEC4]: Tank low (${tank}% < 20%). Pump locked.` };
    if (simState.countToday >= MAX_PER_DAY) return { ok: false, state: "blocked", msg: `TRIP [SEC2]: Daily quota reached (${simState.countToday}/3).` };
    if (now < simState.cooldownUntil) return { ok: false, state: "blocked", msg: `HOLD [SEC3]: Absorb cooldown active (${Math.ceil((simState.cooldownUntil - now) / 1000)}s demo = 4h).` };
    if (hitlInput.checked) return { ok: false, state: "pending", msg: "HOLD [SEC9]: Awaiting operator approval before dosing." };
    return { ok: true, state: "ok", msg: "PASS: All SEC1–SEC9 checks clear." };
  }

  function executeInjection(label) {
    simState.countToday += 1;
    simState.cooldownUntil = Date.now() + COOLDOWN_MS;
    simState.pendingHitl = false;
    setSimResult("ok", `EXEC [${label}]: Ca pump ON (60s max · dose #${simState.countToday}/3).`);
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
        setSimResult("idle", `LOG: BER ${conf}% below 75% action gate. No pulse.`);
        updateSimIndicators();
        return;
      }
      const check = evaluateSafety();
      if (check.ok) executeInjection(`BER ${conf}%`);
      else {
        simState.pendingHitl = check.state === "pending";
        setSimResult(check.state, check.msg);
        updateSimIndicators();
      }
    });

    approveBtn.addEventListener("click", () => {
      if (!simState.pendingHitl) return;
      if (estopInput.checked) {
        setSimResult("blocked", "TRIP [SEC6/7]: E-stop active — override denied.");
        updateSimIndicators();
        return;
      }
      if (Number(tankInput.value) < MIN_TANK) {
        setSimResult("blocked", "TRIP [SEC4]: Tank < 20% — override denied.");
        updateSimIndicators();
        return;
      }
      executeInjection("HITL-OK");
    });

    resetBtn.addEventListener("click", () => {
      simState.countToday = 0;
      simState.cooldownUntil = 0;
      simState.pendingHitl = false;
      estopInput.checked = false;
      hitlInput.checked = false;
      tankInput.value = "72";
      confInput.value = "88";
      setSimResult("idle", "RESET — bench back to nominal defaults.");
      updateSimIndicators();
    });

    updateSimIndicators();
    setInterval(updateSimIndicators, 1000);
  }
})();
