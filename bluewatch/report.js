"use strict";

const stepLabel = document.querySelector("#step");
const prompt = document.querySelector("#prompt");
const options = document.querySelector("#choices");
const locations = ["Kordon", "Bostanlı"];
const language = window.PORTFOLYO_DIL.preferred();
window.PORTFOLYO_DIL.apply(language);
const copy = language === "en" ? {
  step: "Step",
  types: ["Plastic", "Glass", "Metal"],
  typeQuestion: "What did you find on the coast?",
  placeQuestion: "Choose a coastal location for the sample report.",
  result: (type, place) => "You selected “" + type + "” for " + place + ".",
  back: "Back",
  restart: "Try again",
} : {
  step: "Adım",
  types: ["Plastik", "Cam", "Metal"],
  typeQuestion: "Kıyıda ne gördün?",
  placeQuestion: "Örnek bildirim için bir kıyı seç.",
  result: (type, place) => place + " için “" + type + "” seçtin.",
  back: "Geri",
  restart: "Yeniden dene",
};

function showStep(step, question, choices, focus = true) {
  stepLabel.textContent = copy.step + " " + step + " / 3";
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
  const choices = copy.types.map((type) => [type, () => choosePlace(type)]);
  showStep(1, copy.typeQuestion, choices, focus);
}

function choosePlace(type) {
  const choices = locations.map((place) => [place, () => showResult(type, place)]);
  choices.push([copy.back, chooseType]);
  showStep(2, copy.placeQuestion, choices);
}

function showResult(type, place) {
  showStep(3, copy.result(type, place), [[copy.restart, chooseType]]);
}

chooseType(false);
