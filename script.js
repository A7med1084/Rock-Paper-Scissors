"use strict";

const firsHand = document.querySelector(".first-hand");
const secondHand = document.querySelector(".second-hand");
const items = document.querySelectorAll(".item");
const hands = document.querySelectorAll(".hands");
const result = document.querySelector(".text");
const restartBtn = document.querySelector(".restart");

let gameTimer;

const checkTheWinner = function (index, computerChoice) {
  if (
    (index === 0 && computerChoice === 2) ||
    (index === 1 && computerChoice === 0) ||
    (index === 2 && computerChoice === 1)
  ) {
    result.textContent = "You win!!";
  } else if (index === computerChoice) {
    result.textContent = "Same Same";
  } else {
    result.textContent = "Computer win!!";
  }
};

items.forEach((item, index) => {
  item.addEventListener("click", function () {
    // disabled buttons
    items.forEach((el) => el.classList.add("disabled"));
    item.classList.add("opacity");
    // animation
    firsHand.classList.add("rotate1");
    secondHand.classList.add("rotate2");

    let computerChoice = Math.trunc(Math.random() * 3);

    gameTimer = setTimeout(() => {

      checkTheWinner(index, computerChoice);

      const first = hands[index];
      const second = hands[computerChoice];
      if (index === 2) {
        first.classList.add("fix");
      } else if (computerChoice === 2) {
        second.classList.add("fix");
      }
      const copy1 = first.cloneNode(true);
      const copy2 = second.cloneNode(true);
      firsHand.querySelector("i").replaceWith(copy1);
      secondHand.querySelector("i").replaceWith(copy2);
    }, 2100);
  });
});

// restart the game back to its first state
restartBtn.addEventListener("click", function () {
  clearTimeout(gameTimer);
  // stop the animation and put the two fists back
  firsHand.classList.remove("rotate1");
  secondHand.classList.remove("rotate2");
  firsHand.innerHTML = '<i class="fa-regular fa-hand-back-fist p1"></i>';
  secondHand.innerHTML = '<i class="fa-regular fa-hand-back-fist p2"></i>';
  // reset the text and enable the buttons again
  result.textContent = "let's start";
  items.forEach((el) => el.classList.remove("disabled", "opacity"));
  hands.forEach((hand) => hand.classList.remove("fix"));
});
