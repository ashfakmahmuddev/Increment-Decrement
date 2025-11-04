let minusBtn = document.getElementById("minusBtn");
let result = document.getElementById("result");
let plusBtn = document.getElementById("plusBtn");
let increment = document.getElementById("increment");
let decrement = document.getElementById("decrement");

plusBtn.addEventListener("click", () => {
  if (result.innerText < 10) {
    result.innerText++;
    increment.setAttribute("hidden", true);
    decrement.setAttribute("hidden", true);
  } else {
    increment.removeAttribute("hidden");
    decrement.setAttribute("hidden", true);
    // let utterance = new SpeechSynthesisUtterance(
    //   "You can not increment above 10"
    // );
    // speechSynthesis.speak(utterance);
  }
});
minusBtn.addEventListener("click", () => {
  if (result.innerText > 0) {
    result.innerText--;
    increment.setAttribute("hidden", true);
    decrement.setAttribute("hidden", true);
  } else {
    decrement.removeAttribute("hidden");
    increment.setAttribute("hidden", true);
    // let utterance = new SpeechSynthesisUtterance(
    //   "You can not decrement below 0"
    // );
    // speechSynthesis.speak(utterance);
  }
});
