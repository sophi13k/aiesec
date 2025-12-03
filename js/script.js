const man = document.getElementById("man");
const shout = document.getElementById("shout");
const finalText = document.getElementById("finalText");

const margin = 100; // відступ від країв
const phrases = [
  "А?",
  "ААА А ААА !???",
  "АААААААААААА ААААА АААААА??????",
  "аааааааааа...."
];
let phraseIndex = 0;

function showMan(x, y) {
  man.style.left = x + "px";
  man.style.top = y + "px";
}

function shoutPhrase(x, y) {
  const phrase = phrases[phraseIndex % phrases.length];
  phraseIndex++;

  shout.textContent = phrase;

  let bubbleX = x + 90;
  let bubbleY = y - 60;

  if (bubbleX + 240 > window.innerWidth) bubbleX = window.innerWidth - 240;
  if (bubbleX < margin) bubbleX = margin;
  if (bubbleY < margin / 2) bubbleY = margin / 2;
  if (bubbleY + 100 > window.innerHeight) bubbleY = window.innerHeight - 120;

  shout.style.left = bubbleX + "px";
  shout.style.top = bubbleY + "px";

  shout.style.opacity = 1;
  setTimeout(() => { shout.style.opacity = 0; }, 1500);

  if (phraseIndex === phrases.length) {
    setTimeout(showFinal, 2000);
  }
}

function randomPoint() {
  const x = Math.floor(Math.random() * (window.innerWidth - 2 * margin)) + margin;
  const y = Math.floor(Math.random() * (window.innerHeight - 2 * margin)) + margin;
  return {x, y};
}

function moveNext() {
  if (phraseIndex < phrases.length) {
    const {x, y} = randomPoint();
    showMan(x, y);
    shoutPhrase(x, y);
    setTimeout(moveNext, 2000);
  }
}

function showFinal() {
  man.style.display = "none";
  finalText.classList.add("show");
}

moveNext();
