// ----------------------
// Part 1: Variables & Conditionals
// ----------------------
let userName = "Student"; // variable declaration
let userAge = 20;

if (userAge >= 18) {
  console.log(userName + " is an adult.");
} else {
  console.log(userName + " is not an adult.");
}

// ----------------------
// Part 2: Custom Functions
// ----------------------
function greetUser(name) {
  return `Hello, ${name}! Welcome to the demo.`;
}

function addNumbers(a, b) {
  return a + b;
}

// ----------------------
// Part 3: Loops
// ----------------------
function listNumbers() {
  const numberList = document.getElementById("numberList");
  numberList.innerHTML = ""; // clear previous list

  // For loop
  for (let i = 1; i <= 5; i++) {
    let li = document.createElement("li");
    li.textContent = `Number: ${i}`;
    numberList.appendChild(li);
  }

  // While loop
  let count = 1;
  while (count <= 3) {
    let li = document.createElement("li");
    li.textContent = `Extra count: ${count}`;
    numberList.appendChild(li);
    count++;
  }
}

// ----------------------
// Part 4: DOM Interactions
// ----------------------
document.getElementById("greetBtn").addEventListener("click", function () {
  document.getElementById("output").textContent = greetUser(userName);
});

document.getElementById("calcBtn").addEventListener("click", function () {
  let result = addNumbers(10, 20);
  document.getElementById("output").textContent = `10 + 20 = ${result}`;
});

document.getElementById("listNumbersBtn").addEventListener("click", listNumbers);
