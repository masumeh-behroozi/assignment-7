
let playerName = prompt("Enter your name:");
let playerAge = Number(prompt("Enter your age:"));
let favoritePlanet = prompt("What is your favorite planet?");

alert(`Welcome ${playerName}! At ${playerAge}, you're ready to explore ${favoritePlanet}! 🚀`);


let supplies = ['Fuel Tank', 'Oxygen Cylinder', 'Food Pack', 'Space Suit'];

let spaceship = {
  'fuel tank': { quantity: 3, status: 'full' },
  'oxygen cylinder': { quantity: 5, status: 'full' },
  'food pack': { quantity: 10, status: 'ready' },
  'space suit': { quantity: 2, status: 'ready' }
};

let missionPoints = 0;



for (let i = 1; i <= 3; i++) {

  let accept = prompt(`Mission ${i}: Accept new task? (yes/no)`);

  if (accept.toLowerCase() === "yes") {

    alert("Available supplies:\n" + supplies.join("\n"));

    let choice = prompt("Which supply do you want to use?").toLowerCase();

    if (spaceship[choice] && spaceship[choice].quantity > 0) {

      spaceship[choice].quantity--;
      missionPoints += 10;

      alert(`Good job! You used ${choice}. ⭐ +10 points`);

    } else {

      alert("Not enough supplies! ❌");

    }

  } else {

    alert("You skipped this mission.");

  }
}



function refillSupply(itemName, amount) {
  if (spaceship[itemName]) {
    spaceship[itemName].quantity += amount;
    alert(`${itemName} refilled by ${amount}`);
  } else {
    alert("Item not found!");
  }
}


for (let i = 0; i < 2; i++) {

  let item = prompt("Which supply do you want to refill?").toLowerCase();
  let amount = Number(prompt("How much do you want to add?"));

  refillSupply(item, amount);
}



let report = "🚀 Mission Report:\n";

for (let item in spaceship) {
  report += `${item}: ${spaceship[item].quantity}\n`;
}

alert(report);

alert(`Great job, ${playerName}! You completed 3 missions and earned ${missionPoints} points! ⭐`);