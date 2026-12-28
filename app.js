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
      nav_work: "Projets IA",
      nav_bench: "Banc IA",
      nav_logbook: "Parcours",
      nav_contact: "Contact",
      dossier_avail: "RECHERCHE PFE IA · FÉV–JUIN 2027",
      hero_eyebrow: "MOHAMED KOUSSAY BEN MESSADI — IA APPLIQUÉE & SYSTÈMES",
      h1_a: "J’entraîne des modèles qui",
      h1_em: "voient, raisonnent,",
      h1_b: "et restent rapides sous contraintes réelles.",
      hero_lead: "Élève ingénieur en 5e année à ESPRIT (major en 4e année, option IoSys). Je fine-tune des LLM bilingues en QLoRA, j’orchestre des agents vocaux sous LangGraph, je quantifie des modèles de vision en INT8 et j’encadre l’inférence par des garde-fous déterministes.",
      cta_email: "Envoyer un mail ↗",
      cta_bench: "Tester le banc IA ↓",
      work_title: "Travaux IA choisis",
      work_note: "3 études de cas · 4 entrées d’archive",
      lbl_problem: "Problème",
      lbl_approach: "Choix",
      lbl_reality: "Mesuré",
      va_problem: "Un LLM seul peut halluciner des consignes de guidage, et YOLO FP32 en continu sature le CPU d’une carte embarquée à ~70 %. Une personne malvoyante a besoin d’outils fiables et d’alertes locales immédiates.",
      va_approach: "Agent d’état LangGraph à 15 outils (Groq Llama 3.3 70B, Whisper local, VLM scène/OCR, Maps, gTTS) derrière FastAPI WebSocket. Couplé à YOLOv8 Nano quantifié INT8 (OpenVINO) déclenché par capteur laser VL53L0X sous 1,2 m.",
      va_reality: "90,5 % mAP@0.5 (70,6 % mAP@0.5-95, 88,5 % rappel) sur 8 265 images / 28 classes après 96 epochs · ~85 % de charge CPU économisée · ~2,5 s de latence vocale bout-en-bout.",
      spec_toggle: "Voir le dataset & la courbe PR",
      va_extra: "Dataset fusionné et dédupliqué (6 725 train / 1 540 val, dont 6 000 images WOTR mappées vers 28 classes) avec mosaic, HSV jitter, flip et random erasing. Image découpée en tiers Gauche/Centre/Droite (213 / 426 px sur 640 px).",
      fig01_cap: "Entraînement 96 epochs (pertes box/cls/dfl, P/R, mAP50 = 0,905). Cliquer pour agrandir.",
      nc_problem: "Appeler une API généraliste sur chaque ticket support FR/AR est lent, coûteux à grande échelle et irrégulier en ton comme en arabe standard (MSA).",
      nc_approach: "Fine-tuning de Mistral 7B Instruct en QLoRA (base 4-bit NF4 gelée + adaptateurs LoRA r=16 via bitsandbytes, peft et trl) sur 2–3 epochs pour éviter le surapprentissage. Servi par FastAPI + Pydantic + Docker sur Google Cloud Run avec normalisation Unicode et cache TTL.",
      nc_reality: "15K+ paires FR/AR (Bitext Customer Support + FAQ internes anonymisées + augmentation synthétique contrôlée), PII retirées, dédupliquées et découpées 80/10/10 stratifiées. Réponses FAQ en cache en quelques ms (0 € GPU) ; logs JSON latence/tokens/coût sur Cloud Logging.",
      spec_toggle_nc: "Voir la préparation des données & l’évaluation",
      nc_extra: "La normalisation arabe unifie les variantes d’alef (أ / إ / آ → ا) et retire le tashkeel avant hachage et tokenisation. Sélection du checkpoint sur eval_loss/perplexité, ROUGE-L, exactitude d’intention et relecture humaine FR/AR.",
      sg_problem: "Un modèle de vision exposé aux variations lumineuses d’une serre finit toujours par produire un faux positif. Relier une probabilité brute à une pompe chimique risque de brûler les plants.",
      sg_approach: "Pipeline ONNX Runtime à double modèle : YOLOv8n détecte le BER sur fruits (4 classes) et un second modèle classe 10 maladies foliaires PlantVillage. Avec 1 scan toutes les 10 min, ONNX FP32 évite une calibration INT8 inutile.",
      sg_reality: "Filtrage post-inférence par 9 règles déterministes (SEC1–SEC9) : seuil ≥ 75 %, durée max 60 s, 3 doses/24 h, cooldown 4 h, réservoir ≥ 20 %, arrêt d’urgence et validation humaine HITL (SEC9). Déployé sur RPi 4 + ESP32/MQTT.",
      spec_toggle_sg: "Voir les autres captures du tableau de bord",
      sg_extra: "Les maladies foliaires ne déclenchent aucune injection — elles émettent des recommandations de traitement. Simulateur inclus sans matériel.",
      fig02_cap: "Tableau de bord de supervision post-inférence (Flask + SQLite + MQTT). Cliquer pour agrandir.",
      ledger_title: "Index des archives (04–07)",
      filter_all: "Tous",
      filter_ai: "IA & Agents",
      filter_systems: "Full-Stack",
      filter_edge: "Edge & Mobile",
      l_erp: "Chatbot parents IA et score explicable de risque de décrochage intégrés à une plateforme MERN à 6 rôles RBAC avec moteur de bulletins tunisiens.",
      l_ware: "Recommandations de routage via OpenAI API couplées à l’agrégation géospatiale MongoDB ($geoNear), documentation Swagger et rapports PDFKit.",
      l_ecom: "Plateforme e-commerce B2C livrée chez Hydra Net TN : API REST Laravel, frontend React/TypeScript, MySQL normalisé, JWT, tests Postman et Docker Compose.",
      l_pill: "App Android native de suivi médical : Kotlin MVVM, Room (5 entités), scan CameraX, rappels AlarmManager, alertes d’interactions et TTS.",
      bench_title: "Banc IA",
      bench_note: "Démos interactives navigateur",
      tab_llm: "Routeur Cache & Coût LLM (Cas 02)",
      tab_vision: "Garde-fous Vision · SEC1–SEC9 (Cas 03)",
      llm_intro: "Testez la normalisation FR/AR + cache TTL du cas 02 (NeoCorteX). Envoyez deux variantes de la même question pour voir un appel GPU coûteux devenir un cache HIT à ~5 ms et 0 $.",
      llm_query_label: "REQUÊTE UTILISATEUR (FR / AR)",
      llm_cache_toggle: "Activer lookup normalisé",
      llm_send: "Envoyer /chat",
      llm_clear: "Vider cache",
      bench_desc: "Banc de test du garde-fou post-inférence calcium du cas 03. Descendez le réservoir sous 20 %, activez l’arrêt d’urgence ou SEC9 (validation humaine) avant une détection BER.",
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
      exp_neocortex: "Assistant support client bilingue FR/AR : fine-tuning QLoRA de Mistral 7B sur 15K+ paires (ETL stratifié, nettoyage, évaluation) et API FastAPI avec cache TTL, logs latence/coût, Docker et Google Cloud Run.",
      exp_esprit: "Développement de VisionAid : agent vocal LangGraph (15 outils, Whisper local), YOLOv8 INT8 OpenVINO (90,5 % mAP@0.5), déclenchement VL53L0X I²C (−85 % CPU), app Android Kotlin en double WebSocket + MJPEG.",
      exp_hydra: "Livraison d’une plateforme e-commerce B2C : API REST Laravel, interface React + TypeScript, base MySQL normalisée, auth JWT, panier persistant, tests Postman et Docker Compose.",
      edu_title: "Formation & Outils",
      edu_esprit: "IA, IoT & Systèmes Intelligents. Major de promotion en 4e année (2025–2026). Cycle préparatoire intégré (2022–2024).",
      edu_bac: "Baccalauréat Sciences Mathématiques.",
      edu_certs: "Architecture 5G (NSA/SA, SBA, URLLC/eMBB/mMTC), TCP/IP, routage, commutation, VLAN et sécurité réseau.",
      contact_title: "Ligne directe",
      contact_note: "AR (Natif) · FR (C1) · EN (C1)",
      contact_desc: "Je cherche un stage PFE de 4 à 6 mois dès février 2027 en IA appliquée, systèmes LLM/multi-agents ou vision par ordinateur prêts pour la production.",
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

  // Bench Tabs
  const tabs = document.querySelectorAll('[role="tab"]');
  const panels = document.querySelectorAll('[role="tabpanel"]');

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
      const targetId = tab.getAttribute("aria-controls");
      panels.forEach((p) => {
        p.hidden = p.id !== targetId;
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

  // TAB 1: LLM Cache & Cost Router (Case 02 NeoCorteX)
  const llmInput = document.getElementById("llm-query");
  const llmCacheBox = document.getElementById("llm-cache-enabled");
  const llmNormKey = document.getElementById("llm-norm-key");
  const llmSend = document.getElementById("llm-send");
  const llmClear = document.getElementById("llm-clear");
  const llmResponse = document.getElementById("llm-response");
  const llmHitRate = document.getElementById("llm-hit-rate");
  const llmLatency = document.getElementById("llm-latency");
  const llmSaved = document.getElementById("llm-saved");
  const llmLog = document.getElementById("llm-log");

  const llmCache = new Map();
  let llmReqs = 0;
  let llmHits = 0;
  let llmSavedUsd = 0;

  function detectLang(text) {
    return /[\u0600-\u06FF]/.test(text) ? "ar" : "fr";
  }

  function normalizePrompt(raw) {
    const lang = detectLang(raw);
    let clean = raw
      .normalize("NFKC")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ")
      .replace(/[?!.،؟]+$/g, "")
      .trim();
    if (lang === "ar") {
      clean = clean
        .replace(/[\u064B-\u0652]/g, "")
        .replace(/[أإآ]/g, "ا")
        .replace(/ى/g, "ي");
    }
    return { lang, key: `${lang}:${clean}` };
  }

  function mockAnswer(norm) {
    if (norm.key.includes("mot de passe")) {
      return {
        text: "Pour réinitialiser votre mot de passe, ouvrez Paramètres > Sécurité > Modifier le mot de passe.",
        tokens: 86,
      };
    }
    if (norm.key.includes("كلمة المرور")) {
      return {
        text: "لتغيير كلمة المرور، يرجى الدخول إلى إعدادات الحساب ثم اختيار تعديل كلمة المرور.",
        tokens: 92,
      };
    }
    if (norm.key.includes("الغاء الطلب")) {
      return {
        text: "يمكنك إلغاء الطلب قبل الشحن من صفحة طلباتي. إذا تم الشحن، سأحولك إلى أحد الموظفين.",
        tokens: 104,
      };
    }
    return {
      text: "Demande prise en charge par Mistral 7B QLoRA. Un résumé structuré est prêt pour l’agent support.",
      tokens: 94,
    };
  }

  function appendLlmLog(entry) {
    if (!llmLog) return;
    const li = document.createElement("li");
    li.textContent = JSON.stringify(entry);
    llmLog.prepend(li);
    while (llmLog.children.length > 8) {
      llmLog.removeChild(llmLog.lastElementChild);
    }
  }

  function updateNormPreview() {
    if (!llmInput || !llmNormKey) return;
    const { key } = normalizePrompt(llmInput.value || "");
    llmNormKey.textContent = key || "fr:";
  }

  function updateLlmMetrics(lastMs) {
    const rate = llmReqs ? Math.round((llmHits / llmReqs) * 100) : 0;
    llmHitRate.textContent = `${rate}%`;
    llmLatency.textContent = `${lastMs} ms`;
    llmSaved.textContent = `$${llmSavedUsd.toFixed(4)}`;
  }

  if (llmInput && llmSend) {
    llmInput.addEventListener("input", updateNormPreview);
    document.querySelectorAll(".preset-btn").forEach((b) => {
      b.addEventListener("click", () => {
        llmInput.value = b.dataset.prompt || "";
        updateNormPreview();
      });
    });

    llmSend.addEventListener("click", () => {
      const raw = llmInput.value.trim();
      if (!raw) return;
      const norm = normalizePrompt(raw);
      const useCache = Boolean(llmCacheBox && llmCacheBox.checked);
      llmReqs += 1;
      const estCost = 0.0018;

      if (useCache && llmCache.has(norm.key)) {
        llmHits += 1;
        llmSavedUsd += estCost;
        const cached = llmCache.get(norm.key);
        const ms = 4 + (llmReqs % 3);
        llmResponse.dataset.state = "ok";
        llmResponse.textContent = `CACHE HIT (${ms} ms · $0) — ${cached.text}`;
        updateLlmMetrics(ms);
        appendLlmLog({ event: "chat", lang: norm.lang, cache: "HIT", latency_ms: ms, tokens: 0, cost_usd: 0 });
      } else {
        const out = mockAnswer(norm);
        const ms = 640 + (out.tokens * 2);
        if (useCache) llmCache.set(norm.key, out);
        llmResponse.dataset.state = "pending";
        llmResponse.textContent = `CACHE MISS → Mistral 7B QLoRA (${ms} ms · $${estCost.toFixed(4)}) — ${out.text}`;
        updateLlmMetrics(ms);
        appendLlmLog({ event: "chat", lang: norm.lang, cache: "MISS", latency_ms: ms, tokens: out.tokens, cost_usd: estCost });
      }
    });

    llmClear.addEventListener("click", () => {
      llmCache.clear();
      llmReqs = 0;
      llmHits = 0;
      llmSavedUsd = 0;
      llmHitRate.textContent = "0%";
      llmLatency.textContent = "-- ms";
      llmSaved.textContent = "$0.0000";
      llmResponse.dataset.state = "idle";
      llmResponse.textContent = "CACHE FLUSHED — next prompt will trigger model inference.";
      if (llmLog) llmLog.innerHTML = "";
    });

    updateNormPreview();
  }

  // TAB 2: SEC1-SEC9 Vision Guardrails Bench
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
