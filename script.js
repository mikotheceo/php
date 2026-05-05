const template = document.querySelector("#alert-template");
const runButton = document.querySelector(".run-btn");
const sourceButton = document.querySelector(".soft-btn");
const contractButton = document.querySelector(".contract");

const alerts = [
  "Notice: undefined conviction in /trench/entry.php on line 69",
  "Warning: potential detected in /bags/cope.php on line 404",
  "Deprecated: waiting for marketing wallet since last cycle",
  "Fatal error: profit target not declared before entry",
  "Parse error: unexpected jeet while expecting send",
  "Notice: roadmap exists but chart returned null",
];

let z = 10;

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function spawnAlert(text = alerts[Math.floor(Math.random() * alerts.length)]) {
  const node = template.content.firstElementChild.cloneNode(true);
  node.querySelector("p").textContent = text;
  node.style.left = `${randomBetween(24, 76)}vw`;
  node.style.top = `${randomBetween(22, 78)}vh`;
  node.style.zIndex = z++;

  node.querySelector("button").addEventListener("click", () => node.remove());
  document.body.appendChild(node);

  const active = document.querySelectorAll(".alert");
  if (active.length > 8) active[0].remove();
}

runButton.addEventListener("click", () => {
  spawnAlert("PHP says: Probably Has Potential.");
  window.setTimeout(() => spawnAlert(), 180);
  window.setTimeout(() => spawnAlert(), 360);
});

sourceButton.addEventListener("click", () => {
  spawnAlert("view-source: no utility found, potential remains intact");
});

contractButton?.addEventListener("click", async () => {
  const value = contractButton.dataset.copy || "";
  const label = contractButton.querySelector("span");

  try {
    await navigator.clipboard.writeText(value);
    label.textContent = "copied";
    window.setTimeout(() => {
      label.textContent = "contract";
    }, 900);
  } catch {
    label.textContent = "copy failed";
  }
});

window.setTimeout(() => spawnAlert("localhost says: this probably has potential"), 900);
