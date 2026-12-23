(() => {
  "use strict";
  if (!window.CODE_IDE) return;

  const ide = window.CODE_IDE;
  const list = document.getElementById("project-stage-list");
  const play = document.getElementById("playReplay");

  const firstSteps = new Map([["Introduction",0]]);
  ide.replay.forEach(({ phase }, index) => {
    if (!firstSteps.has(phase)) firstSteps.set(phase, index + 1);
  });
  const buttons = new Map();
  for (const [phase, firstStep] of firstSteps) {
    const [number, title] = phase.includes(" · ")?phase.split(" · "):["",phase];
    const item = document.createElement("li");
    const button = document.createElement("button");
    const index = document.createElement("span");
    const label = document.createElement("span");
    button.type = "button";
    button.className = "project-stage";
    index.textContent = number;
    label.textContent = title;
    button.append(index, label);
    button.addEventListener("click", () => {
      if (play.getAttribute("aria-pressed") === "true") play.click();
      ide.setStep(firstStep);
    });
    buttons.set(phase, button);
    item.append(button);
    list.append(item);
  }

  let current;
  function selectActive() {
    const phase = ide.replay[ide.state.step - 1]?.phase||"Introduction";
    if (phase === current) return;
    buttons.get(current)?.removeAttribute("aria-current");
    buttons.get(phase)?.setAttribute("aria-current", "step");
    current = phase;
  }

  selectActive();
  new MutationObserver(selectActive).observe(document.getElementById("topStep"), { childList: true });
})();
