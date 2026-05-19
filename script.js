"use strict";

// const bill = 500;

// const tip =
//   bill >= 50 && bill <= 300
//     ? bill * 0.1
//     : bill < 50
//     ? 0
//     : bill > 300
//     ? bill * 0.2
//     : "Not a valid number";
// console.log(tip);

// function declaration --------------
// function calcAge1(birthYear,currentYear) {
//     return currentYear - birthYear;
// }

// function expression ------------------
// const calcAge2 = function (birthYear,currentYear) {
//     return currentYear - birthYear;
// }

// arrow function -------------------
// const calcAge3 = (birthYear,currentYear) => currentYear - birthYear;

// console.log(calcAge1(2005, 2026));
// console.log(calcAge2(2005, 2026));
// console.log(calcAge3(2005, 2026));

// function cutFruitPieces(fruit) {
//     return fruit * 4;
// }

// function fruitProcessor(apples, oranges) {
//     const applePieces = cutFruitPieces (apples) ;
//     const orangePieces = cutFruitPieces (oranges);
//     const juice = `Juice with ${applePieces} piece of apple and ${orangePieces} pieces of orange.`;
//     return juice;
// }
// console. log (fruitProcessor (2, 3));
// console. log (fruitProcessor (2, 3));

// const calcAverage = (score1, score2, score3) => (score1 + score2 + score3) / 3;

// const scoreDolphins = calcAverage(44, 23, 71);
// const scoreKoalas = calcAverage(65, 54, 49);

// const checWinner = function(avgDolphines, avgKoalas) {
//     if (avgDolphines > 2 * avgKoalas) {
//         return `Dolphins win (${avgDolphines} vs. ${avgKoalas})`;
//     }
//     else if (avgKoalas > 2 * avgDolphines) {
//         return `Dolphins win (${avgKoalas} vs. ${avgDolphines})`;
//     }
//     else {
//         return "No team win...";
//     }
// }
// console.log (checWinner (scoreDolphins, scoreKoalas));

//---------------------------------

// const friends = [
//     ["Ahmed", "Mohamed", "Mostafa"],
//     ["Youssif", "Ali", "Omar"]
// ];

// const years = new Array(
//     [1991, 2008, 2011],
//     [2018, 2023, 2026]
// );

// friends[0][1] = years[1][1];

// console.log(friends[0][1]);
// console.log(years[1][2]);

// //-------------------------------

// const userName = "Ahmed Anwar Mohamed";

// const newUserName = userName.replace(/[a-z A-Z]/g, "-");

// //-------------------------------

// console.log(newUserName);

// const names = [
//     ["Ahmed", "Mohamed", "Mostafa"],
//     "Youssif"
// ];

// const numbers = new Array(
//     1991, 2008, 2011, names
// );

// console.log(numbers[3][1][names[1].length - 1]);

//----------------------------------

// const ahmed = {
//     firstName: "Ahmed",
//     lastName: "Anwar",
//     birthYear: 2005,
//     job: "student",
//     friends: ["Mohamed", "Ahmed", "Youssif"],
//     calcAge: function() {
//         this.age = 2026 - this.birthYear;
//         return this.age;
//     },
// };
// console.log(ahmed.calcAge());

//----------------------------------

// const ahmedsArray = [
//     'Ahmed',
//     'Anwar',
//     2026 - 2005,
//     'student',
//     ["Ahmed", "Youssif", "Mohamed"]
// ]

// for (let i = 0; i < ahmedsArray.length; i++) {
//     if (i < ahmedsArray.length - 1) {
//         console.log(ahmedsArray[i])
//     } else {
//         for (let j = 0; j < ahmedsArray[i].length; j++) {
//             console.log(ahmedsArray[i][j])
//         }
//     }
// }

// for (let i = 0; i < ahmedsArray.length; i++) {
//     if (typeof ahmedsArray[i] === "string") {
//         console.log(ahmedsArray[i]);
//     } else {
//         continue;
//     }
// }

//------------------------------------------

// function createPhoneNumber(numbers){
//   let result = "(";
//   for (let i = 0; i < numbers.length; i++) {
//     for (let j = 0; j < numbers.length - i; j++) {
//       if (numbers[j] > numbers[j + 1]) {
//         [numbers[j], numbers[j + 1]] = [numbers[j + 1], numbers[j]];
//       }
//     }
//   }
//   if (numbers[0] === 0) {
//     let num = numbers.shift(numbers[0]);
//     numbers.push(num);
//   }
//   for (let i = 0; i < 3; i++) {
//     result += numbers[i];
//   }
//   result += ") ";
//   for (let i = 3; i < numbers.length; i++) {
//     if (i < 6) result += numbers[i];
//     else if (i === 6) {
//       result += "-";
//       result += numbers[i];
//     } else result += numbers[i];
//   }
//   return result;
// }

// console.log(createPhoneNumber([2, 4, 3, 3, 0, 9, 7, 4, 5, 8]));

//----------------------------------------------

// const random = function (start, end) {
//   let num = Math.trunc(Math.random() * (end - start + 1)) + start;
//   return num;
// };

// console.log(random(0, 7));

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
