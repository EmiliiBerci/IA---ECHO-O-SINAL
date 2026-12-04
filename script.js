import { caseCodes, scenes, endings } from "./narrativa.js";

const title = document.getElementById("title");
const sceneLabel = document.getElementById("sceneLabel");
const sceneNumber = document.getElementById("sceneNumber");
const story = document.getElementById("story");
const terminal = document.getElementById("terminal");
const choices = document.getElementById("choices");
const feedback = document.getElementById("feedback");
const timeDisplay = document.getElementById("time");
const caseCode = document.getElementById("caseCode");
const suspicionValue = document.getElementById("suspicion");
const confidenceValue = document.getElementById("confidence");
const suspicionBar = document.getElementById("suspicionBar");
const confidenceBar = document.getElementById("confidenceBar");
const evidenceList = document.getElementById("evidenceList");
const progress = document.getElementById("progress");
const progressTrack = document.querySelector(".progress-track");
const chapter = document.getElementById("chapter");

const state = {
  sceneIndex: 0,
  suspicion: 20,
  confidence: 50,
  remainingSeconds: 72 * 60 * 60,
  evidence: [],
  history: [],
  finalDecision: "audit",
  ended: false,
  code: caseCodes[Math.floor(Math.random() * caseCodes.length)]
};

caseCode.textContent = "CASO #" + state.code;

function clamp(value) {
  return Math.max(0, Math.min(100, value));
}

function formatClock(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return [hours, minutes, secs].map(function (part) {
    return String(part).padStart(2, "0");
  }).join(":");
}

function updateTimer() {
  if (state.ended || state.remainingSeconds <= 0) return;
  state.remainingSeconds -= 1;
  timeDisplay.textContent = formatClock(state.remainingSeconds);
}

function updateMeters() {
  state.suspicion = clamp(state.suspicion);
  state.confidence = clamp(state.confidence);
  suspicionValue.textContent = state.suspicion + "%";
  confidenceValue.textContent = state.confidence + "%";
  suspicionBar.style.width = state.suspicion + "%";
  confidenceBar.style.width = state.confidence + "%";
  suspicionBar.setAttribute("aria-valuenow", String(state.suspicion));
  confidenceBar.setAttribute("aria-valuenow", String(state.confidence));
}

function renderEvidence() {
  evidenceList.replaceChildren();
  if (state.evidence.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "Ainda não há pistas.";
    evidenceList.append(empty);
    return;
  }

  for (const clue of state.evidence) {
    const item = document.createElement("div");
    item.className = "evidence-item";
    item.textContent = clue;
    evidenceList.append(item);
  }
}

function addParagraph(text) {
  const paragraph = document.createElement("p");
  paragraph.textContent = text
    .replace("{codigo}", state.code)
    .replace("{tempo}", formatClock(state.remainingSeconds));
  story.append(paragraph);
}

function makeChoiceButton(label, index) {
  const button = document.createElement("button");
  button.className = "choice";
  button.type = "button";
  button.dataset.choice = String(index);

  const key = document.createElement("span");
  key.className = "choice-key";
  key.setAttribute("aria-hidden", "true");
  key.textContent = String.fromCharCode(65 + index);

  const text = document.createElement("span");
  text.className = "choice-text";
  text.textContent = label;

  button.append(key, text);
  return button;
}

function renderEnding() {
  const result = endings[state.finalDecision] || endings.audit;
  const tag = document.createElement("p");
  tag.className = "ending-tag";
  tag.textContent = "✓ INVESTIGAÇÃO CONCLUÍDA";
  story.append(tag);

  title.textContent = result.title;
  for (const paragraph of result.paragraphs) addParagraph(paragraph);

  const reflection = document.createElement("div");
  reflection.className = "reflection-card";
  const heading = document.createElement("strong");
  heading.textContent = "IMPACTO E REFLEXÃO";
  const message = document.createElement("p");
  message.textContent = result.impact + " E você: que regra criaria antes de usar uma IA na escola?";
  reflection.append(heading, message);
  story.append(reflection);

  const restart = document.createElement("button");
  restart.className = "choice";
  restart.type = "button";
  restart.dataset.action = "restart";
  const key = document.createElement("span");
  key.className = "choice-key";
  key.textContent = "↻";
  key.setAttribute("aria-hidden", "true");
  const text = document.createElement("span");
  text.className = "choice-text";
  text.textContent = "Recomeçar a investigação";
  restart.append(key, text);
  choices.append(restart);
}

function render() {
  const scene = scenes[state.sceneIndex];
  title.textContent = scene.title;
  sceneLabel.textContent = scene.label;
  sceneNumber.textContent = String(state.sceneIndex + 1).padStart(2, "0");
  chapter.textContent = "INVESTIGAÇÃO " + String(state.sceneIndex + 1).padStart(2, "0") + " / 08";
  progress.style.width = (((state.sceneIndex + 1) / scenes.length) * 100) + "%";
  progressTrack.setAttribute("aria-valuenow", String(state.sceneIndex + 1));

  story.replaceChildren();
  terminal.replaceChildren();
  terminal.hidden = !scene.terminal;
  if (scene.terminal) {
    const label = document.createElement("small");
    label.textContent = "REGISTRO DA INVESTIGAÇÃO";
    const line = document.createElement("span");
    line.textContent = scene.terminal.replace("{codigo}", state.code);
    terminal.append(label, line);
  }

  choices.replaceChildren();
  if (scene.ending) {
    state.ended = true;
    renderEnding();
  } else {
    for (const [index, paragraph] of scene.paragraphs.entries()) {
      addParagraph(paragraph);
    }
    for (const [index, option] of scene.choices.entries()) {
      choices.append(makeChoiceButton(option.label, index));
    }
  }

  updateMeters();
  renderEvidence();
  timeDisplay.textContent = formatClock(state.remainingSeconds);
}

function choose(index) {
  const scene = scenes[state.sceneIndex];
  const option = scene.choices[index];
  if (!option) return;

  state.history.push(option.id);
  state.confidence += option.confidence;
  state.suspicion += option.suspicion;

  if (option.evidence && !state.evidence.includes(option.evidence)) {
    state.evidence.push(option.evidence);
  }
  if (scene.finalChoice) state.finalDecision = option.id;

  state.sceneIndex += 1;
  feedback.textContent = option.feedback;
  render();
  feedback.textContent = option.feedback;
}

choices.addEventListener("click", function (event) {
  const restart = event.target.closest("[data-action='restart']");
  if (restart) {
    window.location.reload();
    return;
  }

  const button = event.target.closest("button[data-choice]");
  if (button) choose(Number(button.dataset.choice));
});

render();
window.setInterval(updateTimer, 1000);

