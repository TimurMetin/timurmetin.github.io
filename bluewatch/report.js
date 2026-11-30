"use strict";

const stepLabel = document.querySelector("#step");
const prompt = document.querySelector("#prompt");
const options = document.querySelector("#choices");
const wasteTypes = ["Plastik", "Cam", "Metal"];
const locations = ["Kordon", "Bostanlı"];

function showStep(step, question, choices, focus = true) {
  stepLabel.textContent = "Adım " + step + " / 3";
  prompt.textContent = question;
  options.replaceChildren(...choices.map(([label, onSelect]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", onSelect);
    return button;
  }));
  if (focus) prompt.focus({ preventScroll: true });
}

function chooseType(focus = true) {
  const choices = wasteTypes.map((type) => [type, () => choosePlace(type)]);
  showStep(1, "Kıyıda ne gördün?", choices, focus);
}

function choosePlace(type) {
  const choices = locations.map((place) => [place, () => showResult(type, place)]);
  choices.push(["Geri", chooseType]);
  showStep(2, "Örnek bildirim için bir kıyı seç.", choices);
}

function showResult(type, place) {
  showStep(3, place + " için “" + type + "” seçtin.", [["Yeniden dene", chooseType]]);
}

chooseType(false);
