const colors = ["#2563eb", "#16a34a", "#dc2626", "#9333ea", "#ea580c"];
let colorIndex = 0;

const colorBtn = document.getElementById("colorBtn");
colorBtn.addEventListener("click", () => {
  colorIndex = (colorIndex + 1) % colors.length;
  colorBtn.style.backgroundColor = colors[colorIndex];
});

const greetBtn = document.getElementById("greetBtn");
greetBtn.addEventListener("click", () => {
  const hour = new Date().getHours();
  let greeting = "Good Evening!";

  if (hour < 12) {
    greeting = "Good Morning!";
  } else if (hour < 18) {
    greeting = "Good Afternoon!";
  }

  alert(greeting);
});

const addBtn = document.getElementById("addBtn");
const resultText = document.getElementById("result");

addBtn.addEventListener("click", () => {
  const first = parseFloat(document.getElementById("num1").value);
  const second = parseFloat(document.getElementById("num2").value);

  if (Number.isNaN(first) || Number.isNaN(second)) {
    resultText.textContent = "Result: Please enter both numbers.";
    return;
  }

  resultText.textContent = `Result: ${first + second}`;
});