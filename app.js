import { localized } from "./locale.js";

const gates = {
  not: { label: "NOT", inputs: 1, evaluate: (a) => !a },
  nand: { label: "NAND", inputs: 2, describe: ["두 입력이 모두 1일 때만 출력이 0입니다.", "The output is 0 only when both inputs are 1."], evaluate: (a, b) => !(a && b) },
  nor: { label: "NOR", inputs: 2, describe: ["두 입력이 모두 0일 때만 출력이 1입니다.", "The output is 1 only when both inputs are 0."], evaluate: (a, b) => !(a || b) },
  and: { label: "AND", inputs: 2, describe: ["두 입력이 모두 1일 때만 출력이 1입니다.", "The output is 1 only when both inputs are 1."], evaluate: (a, b) => a && b },
  or: { label: "OR", inputs: 2, describe: ["입력 중 하나라도 1이면 출력이 1입니다.", "The output is 1 when at least one input is 1."], evaluate: (a, b) => a || b },
};

const inverterNotes = [
  [
    "A가 0으로 바뀌면 PMOS가 출력 커패시터를 충전합니다. Y는 VDD(논리 1)까지 올라갑니다.",
    "When A goes low, the PMOS charges the output capacitor and Y rises to VDD (logic 1).",
  ],
  [
    "A가 1로 바뀌면 NMOS가 출력 커패시터를 방전합니다. Y는 GND(논리 0)까지 내려갑니다.",
    "When A goes high, the NMOS discharges the output capacitor and Y falls to GND (logic 0).",
  ],
];

const gateSelect = document.querySelector("#gate");
const demo = gateSelect.closest(".demo");
const inputA = document.querySelector("#input-a");
const inputB = document.querySelector("#input-b");
const signalOutput = document.querySelector("#signal-y");
const truthRows = document.querySelector("#truth-rows");
const gateDisplay = document.querySelector("#gate-display");
const gateNote = document.querySelector("#gate-note");
const inverterCircuit = document.querySelector("#inverter-circuit");
const pmosState = document.querySelector("#pmos-state");
const nmosState = document.querySelector("#nmos-state");
const chargeRoute = document.querySelector("#inverter-charge-route");
const dischargeRoute = document.querySelector("#inverter-discharge-route");
const flowArrows = [...document.querySelectorAll(".inverter-flow-arrow")];
const waveformEdge = document.querySelector("#inverter-waveform-edge");
const waveformInput = document.querySelector("#inverter-input-wave");
const waveformOutput = document.querySelector("#inverter-output-wave");
const waveformReveal = document.querySelector("#inverter-waveform-reveal");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const waveformWidth = 320;
const inputEdgeX = 124;
const outputSettledX = 252;
const transitionDuration = 2143;
let switchingFrame = 0;
const bHeading = document.querySelector("#b-heading");
const binaryRows = [[false, false], [false, true], [true, false], [true, true]];
const unaryRows = [[false], [true]];

function isOn(control) {
  return control.getAttribute("aria-pressed") === "true";
}

function finishSwitching() {
  cancelAnimationFrame(switchingFrame);
  waveformReveal.setAttribute("width", waveformWidth);
  for (const arrow of flowArrows) {
    arrow.setAttribute("hidden", "");
  }
}

function animateSwitching(route) {
  const length = route.getTotalLength();
  const startTime = performance.now();
  waveformReveal.setAttribute("width", inputEdgeX + 2);

  function drawFrame(time) {
    const elapsed = Math.max(0, time - startTime);
    if (elapsed >= transitionDuration || reducedMotion.matches) {
      finishSwitching();
      return;
    }

    const revealX = inputEdgeX + 2 + (waveformWidth - inputEdgeX - 2) * elapsed / transitionDuration;
    waveformReveal.setAttribute("width", revealX);
    const settlingProgress = (revealX - inputEdgeX) / (outputSettledX - inputEdgeX);

    // Stop both arrows when the waveform reaches its settled level.
    for (const [index, arrow] of flowArrows.entries()) {
      const travel = settlingProgress * 1.25 - index * .25;
      const moving = travel > 0 && travel < 1;
      arrow.toggleAttribute("hidden", !moving);
      if (!moving) continue;

      const distance = travel * length;
      const { x, y } = route.getPointAtLength(distance);
      const before = route.getPointAtLength(Math.max(0, distance - 2));
      const after = route.getPointAtLength(Math.min(length, distance + 2));
      const rotation = Math.atan2(after.y - before.y, after.x - before.x) * 180 / Math.PI;
      arrow.setAttribute("transform", `translate(${x} ${y}) rotate(${rotation})`);
    }

    switchingFrame = requestAnimationFrame(drawFrame);
  }

  switchingFrame = requestAnimationFrame(drawFrame);
}

function renderWaveforms(a, switched = false) {
  finishSwitching();
  const inputBefore = a ? 54 : 18;
  const inputAfter = a ? 18 : 54;
  const outputBefore = a ? 90 : 126;
  const outputAfter = a ? 126 : 90;
  waveformEdge.toggleAttribute("hidden", !switched);

  if (switched) {
    waveformInput.setAttribute("d", `M54 ${inputBefore}H${inputEdgeX}V${inputAfter}H308`);
    const outputFirstControl = outputBefore + .8 * (outputAfter - outputBefore);
    waveformOutput.setAttribute("d", `M54 ${outputBefore}H${inputEdgeX + 6}C153 ${outputFirstControl} 196 ${outputAfter} ${outputSettledX} ${outputAfter}H308`);
    if (!reducedMotion.matches) animateSwitching(a ? dischargeRoute : chargeRoute);
  } else {
    waveformInput.setAttribute("d", `M54 ${inputAfter}H308`);
    waveformOutput.setAttribute("d", `M54 ${outputAfter}H308`);
  }
}

function renderGate() {
  const gateId = gateSelect.value;
  const gate = gates[gateId];
  const a = isOn(inputA);
  const b = isOn(inputB);
  const hasB = gate.inputs === 2;
  const y = Number(gate.evaluate(a, b));

  demo.dataset.gate = gateId;
  inputA.querySelector("strong").textContent = Number(a);
  inputB.querySelector("strong").textContent = Number(b);
  inputB.hidden = !hasB;
  bHeading.hidden = !hasB;
  signalOutput.querySelector("strong").textContent = y;
  signalOutput.classList.toggle("active", Boolean(y));
  gateDisplay.textContent = gate.label;
  if (gateId === "not") {
    inverterCircuit.dataset.input = Number(a);
    pmosState.textContent = a ? "OFF" : "ON";
    nmosState.textContent = a ? "ON" : "OFF";
    gateNote.textContent = localized(...inverterNotes[Number(a)]);
  } else {
    gateNote.textContent = localized(...gate.describe);
  }

  const rows = (hasB ? binaryRows : unaryRows).map((inputs) => {
    const row = document.createElement("tr");
    if (inputs[0] === a && (!hasB || inputs[1] === b)) {
      row.classList.add("current");
      row.setAttribute("aria-current", "true");
    }
    const values = [...inputs, gate.evaluate(...inputs)];
    for (const value of values) {
      row.insertCell().textContent = Number(value);
    }
    return row;
  });
  truthRows.replaceChildren(...rows);
}

for (const input of [inputA, inputB]) {
  input.addEventListener("click", () => {
    const pressed = !isOn(input);
    input.setAttribute("aria-pressed", String(pressed));
    renderGate();
    if (input === inputA && gateSelect.value === "not") renderWaveforms(pressed, true);
  });
}
gateSelect.addEventListener("change", () => {
  renderGate();
  renderWaveforms(isOn(inputA));
});
renderGate();
renderWaveforms(isOn(inputA));

document.addEventListener("site-language-change", renderGate);
