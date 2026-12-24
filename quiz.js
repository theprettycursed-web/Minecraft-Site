// Fasce di punteggio -> Mob assegnato
const MOB_TIERS = [
  {
    min: 0,
    max: 25,
    emoji: "🐑",
    mob: "Pecora Smarrita",
    desc: "Pacifica, morbida e spesso distratta tra i fiori. Hai appena iniziato il tuo viaggio: con qualche blocco in più diventerai inarrestabile!"
  },
  {
    min: 26,
    max: 50,
    emoji: "🧟",
    mob: "Zombie di Superficie",
    desc: "Cammini dritto verso l'obiettivo senza fermarti troppo ai dettagli. Conosci le basi della sopravvivenza, ma occhio al sole e ai Creepers!"
  },
  {
    min: 51,
    max: 75,
    emoji: "🏹",
    mob: "Scheletro Cecchino",
    desc: "Mira precisa e ottima conoscenza del gioco. Sai muoverti bene tra biomi, craft e pericoli senza farti cogliere impreparato."
  },
  {
    min: 76,
    max: 99,
    emoji: "🟣",
    mob: "Enderman Esperto",
    desc: "Veloce, astuto e profondo conoscitore delle meccaniche. Teletrasporto mentale tra Overworld, Nether ed End!"
  },
  {
    min: 100,
    max: 100,
    emoji: "🐉",
    mob: "Warden / Ender Dragon",
    desc: "Punteggio perfetto! Sei una leggenda vivente di Minecraft: nessuna meccanica o creatura ha segreti per te."
  }
];

function getMobForPercentage(pct) {
  return MOB_TIERS.find(tier => pct >= tier.min && pct <= tier.max) || MOB_TIERS[0];
}

function initQuiz(config) {
  const app = document.getElementById("quiz-app");
  if (!app || !Array.isArray(config.questions)) return;

  let currentIndex = 0;
  let score = 0;
  let answered = false;

  function renderQuestion() {
    answered = false;
    const q = config.questions[currentIndex];
    const pctProgress = (currentIndex / config.questions.length) * 100;

    app.innerHTML = `
      <div class="quiz-header">
        <div>
          <span class="badge">${config.categoryLabel}</span>
          <h1>${config.title}</h1>
        </div>
        <div class="score-pill">Punteggio: ${score} / ${config.questions.length}</div>
      </div>

      <div class="progress-wrap">
        <div class="progress-bar" style="width: ${pctProgress}%"></div>
      </div>

      <div class="question-box">
        <div class="q-meta">Domanda ${currentIndex + 1} di ${config.questions.length}</div>
        <div class="q-text">${q.question}</div>
        <div class="options" id="options-list"></div>
        <div id="feedback-area"></div>
        <div class="quiz-actions" id="actions-area"></div>
      </div>
    `;

    const optionsList = document.getElementById("options-list");
    q.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = optText;
      btn.addEventListener("click", () => handleAnswer(idx, btn));
      optionsList.appendChild(btn);
    });
  }

  function handleAnswer(selectedIdx, clickedBtn) {
    if (answered) return;
    answered = true;

    const q = config.questions[currentIndex];
    const allBtns = document.querySelectorAll(".option-btn");
    allBtns.forEach(b => (b.disabled = true));

    const isCorrect = selectedIdx === q.correctIndex;
    if (isCorrect) {
      score++;
      clickedBtn.classList.add("correct");
    } else {
      clickedBtn.classList.add("wrong");
      allBtns[q.correctIndex].classList.add("correct");
    }

    const feedbackArea = document.getElementById("feedback-area");
    feedbackArea.innerHTML = `
      <div class="feedback">
        <strong>${isCorrect ? "Corretto! +1 punto" : "Non proprio!"}</strong> — ${q.explanation}
      </div>
    `;

    const actionsArea = document.getElementById("actions-area");
    const isLast = currentIndex === config.questions.length - 1;
    const nextBtn = document.createElement("button");
    nextBtn.className = "btn";
    nextBtn.textContent = isLast ? "Scopri il tuo Mob finale" : "Prossima domanda →";
    nextBtn.addEventListener("click", () => {
      if (isLast) {
        renderResult();
      } else {
        currentIndex++;
        renderQuestion();
      }
    });
    actionsArea.appendChild(nextBtn);
  }

  function renderResult() {
    const total = config.questions.length;
    const percentage = Math.round((score / total) * 100);
    const mobInfo = getMobForPercentage(percentage);

    app.innerHTML = `
      <div class="progress-wrap">
        <div class="progress-bar" style="width: 100%"></div>
      </div>

      <div class="result-box">
        <div class="mob-emblem">${mobInfo.emoji}</div>
        <div class="badge">Risultato Quiz: ${config.title}</div>
        <div class="score-pill">Punteggio finale: ${score} / ${total} (${percentage}%)</div>
        <h2 class="mob-title">Sei un: ${mobInfo.mob}</h2>
        <p class="mob-desc">${mobInfo.desc}</p>
        <div class="result-buttons">
          <button class="btn" id="retry-btn">Ripeti questo quiz</button>
          <a class="btn btn-secondary" href="index.html">Torna alla Home</a>
        </div>
      </div>
    `;

    document.getElementById("retry-btn").addEventListener("click", () => {
      currentIndex = 0;
      score = 0;
      renderQuestion();
    });
  }

  renderQuestion();
}