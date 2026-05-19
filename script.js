"use strict";

const firsHand = document.querySelector(".first-hand");
const secondHand = document.querySelector(".second-hand");
const items = document.querySelectorAll(".item");
const hands = document.querySelectorAll(".hands");
const player1 = document.querySelector(".p1");
const player2 = document.querySelector(".p2");
const result = document.querySelector(".text");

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

    setTimeout(() => {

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
      player1.replaceWith(copy1);
      player2.replaceWith(copy2);
    }, 2100);
  });
});
