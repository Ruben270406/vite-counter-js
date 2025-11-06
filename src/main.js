import './style.css'
let count = 0;
const counter = document.getElementById("account");
const increment = document.getElementById("increase");
const decrement = document.getElementById("decrease");
const reset = document.getElementById("reset");

increment.addEventListener("click", () => {
  count++;
  updateCounter();
});

decrement.addEventListener("click", () => {
  count--;
  updateCounter();
});

reset.addEventListener("click", () => {
  count = 0;
  updateCounter();
});

function updateCounter() {
  counter.textContent = count;
}