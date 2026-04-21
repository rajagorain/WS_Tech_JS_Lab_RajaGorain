// ============================================================
// WS Tech – JavaScript Functions Lab
// Student: Raja Gorain
// ============================================================

// Helper: set output text
function setOutput(id, text) {
  document.getElementById(id).textContent = text;
}

// ─────────────────────────────────────────────
// Q1. greet() – prints Hello JavaScript
// ─────────────────────────────────────────────
function greet() {
  console.log("Hello JavaScript");
  return "Hello JavaScript";
}

function runGreet() {
  setOutput("out1", greet());
}

// ─────────────────────────────────────────────
// Q2. square(n) – returns square of a number
// ─────────────────────────────────────────────
function square(n) {
  return n * n;
}

function runSquare() {
  let n = parseFloat(document.getElementById("in2").value);
  if (isNaN(n)) { setOutput("out2", "Please enter a valid number."); return; }
  setOutput("out2", "square(" + n + ") = " + square(n));
}

// ─────────────────────────────────────────────
// Q3. add(a, b) – returns sum of two numbers
// ─────────────────────────────────────────────
function add(a, b) {
  return a + b;
}

function runAdd() {
  let a = parseFloat(document.getElementById("in3a").value);
  let b = parseFloat(document.getElementById("in3b").value);
  if (isNaN(a) || isNaN(b)) { setOutput("out3", "Please enter both numbers."); return; }
  setOutput("out3", "add(" + a + ", " + b + ") = " + add(a, b));
}

// ─────────────────────────────────────────────
// Q4. isEven(num) – true if even, false if odd
// ─────────────────────────────────────────────
function isEven(num) {
  return num % 2 === 0;
}

function runIsEven() {
  let num = parseInt(document.getElementById("in4").value);
  if (isNaN(num)) { setOutput("out4", "Please enter a valid integer."); return; }
  setOutput("out4", num + " is " + (isEven(num) ? "Even ✅" : "Odd ❌"));
}

// ─────────────────────────────────────────────
// Q5. sayName(name) – displays alert 'Welcome <name>'
// ─────────────────────────────────────────────
function sayName(name) {
  alert("Welcome " + name);
}

function runSayName() {
  let name = document.getElementById("in5").value.trim();
  if (name === "") { alert("Please enter a name first."); return; }
  sayName(name);
}

// ─────────────────────────────────────────────
// Q6. areaOfRectangle(length, width) – returns area
// ─────────────────────────────────────────────
function areaOfRectangle(length, width) {
  return length * width;
}

function runArea() {
  let l = parseFloat(document.getElementById("in6l").value);
  let w = parseFloat(document.getElementById("in6w").value);
  if (isNaN(l) || isNaN(w)) { setOutput("out6", "Please enter both values."); return; }
  setOutput("out6", "Area = " + l + " × " + w + " = " + areaOfRectangle(l, w));
}

// ─────────────────────────────────────────────
// Q7. maxOfTwo(a, b) – returns the larger number
// ─────────────────────────────────────────────
function maxOfTwo(a, b) {
  return a > b ? a : b;
}

function runMax() {
  let a = parseFloat(document.getElementById("in7a").value);
  let b = parseFloat(document.getElementById("in7b").value);
  if (isNaN(a) || isNaN(b)) { setOutput("out7", "Please enter both numbers."); return; }
  setOutput("out7", "Max of " + a + " and " + b + " = " + maxOfTwo(a, b));
}

// ─────────────────────────────────────────────
// Q8. convertToUpper(text) – returns uppercase text
// ─────────────────────────────────────────────
function convertToUpper(text) {
  return text.toUpperCase();
}

function runUpper() {
  let text = document.getElementById("in8").value;
  if (text.trim() === "") { setOutput("out8", "Please enter some text."); return; }
  setOutput("out8", convertToUpper(text));
}

// ─────────────────────────────────────────────
// Q9. calculateBill(price, quantity) – returns total
// ─────────────────────────────────────────────
function calculateBill(price, quantity) {
  return price * quantity;
}

function runBill() {
  let p = parseFloat(document.getElementById("in9p").value);
  let q = parseFloat(document.getElementById("in9q").value);
  if (isNaN(p) || isNaN(q)) { setOutput("out9", "Please enter price and quantity."); return; }
  setOutput("out9", "Total Bill = ₹" + calculateBill(p, q).toFixed(2));
}

// ─────────────────────────────────────────────
// Q10. grade(marks) – returns A / B / C
// ─────────────────────────────────────────────
function grade(marks) {
  if (marks >= 80) return "A";
  else if (marks >= 60) return "B";
  else if (marks >= 40) return "C";
  else return "F";
}

function runGrade() {
  let marks = parseFloat(document.getElementById("in10").value);
  if (isNaN(marks) || marks < 0 || marks > 100) {
    setOutput("out10", "Please enter marks between 0 and 100.");
    return;
  }
  setOutput("out10", "Marks: " + marks + " → Grade: " + grade(marks));
}

// ─────────────────────────────────────────────
// Q11. Arrow function – multiply(a, b)
// ─────────────────────────────────────────────
const multiply = (a, b) => a * b;

function runMultiply() {
  let a = parseFloat(document.getElementById("in11a").value);
  let b = parseFloat(document.getElementById("in11b").value);
  if (isNaN(a) || isNaN(b)) { setOutput("out11", "Please enter both numbers."); return; }
  setOutput("out11", a + " × " + b + " = " + multiply(a, b));
}

// ─────────────────────────────────────────────
// Q12. Arrow function – isPositive(num)
// ─────────────────────────────────────────────
const isPositive = (num) => num > 0;

function runIsPositive() {
  let num = parseFloat(document.getElementById("in12").value);
  if (isNaN(num)) { setOutput("out12", "Please enter a valid number."); return; }
  setOutput("out12", num + " is " + (isPositive(num) ? "Positive ✅" : "Not Positive ❌"));
}

// ─────────────────────────────────────────────
// Q13. Arrow function – cube(n)
// ─────────────────────────────────────────────
const cube = (n) => n * n * n;

function runCube() {
  let n = parseFloat(document.getElementById("in13").value);
  if (isNaN(n)) { setOutput("out13", "Please enter a valid number."); return; }
  setOutput("out13", "cube(" + n + ") = " + cube(n));
}

// ─────────────────────────────────────────────
// Q14. Show current time
// ─────────────────────────────────────────────
function showTime() {
  let now = new Date();
  let timeStr = now.toLocaleTimeString();
  setOutput("out14", "Current Time: " + timeStr);
}

// ─────────────────────────────────────────────
// Q15. Take textbox input and show in alert
// ─────────────────────────────────────────────
function showInputAlert() {
  let val = document.getElementById("in15").value;
  if (val.trim() === "") { alert("Textbox is empty!"); return; }
  alert("You typed: " + val);
}

// ─────────────────────────────────────────────
// Q16. changeColor() – change div background dynamically
// ─────────────────────────────────────────────
const bgColors = ["#bee3f8", "#c6f6d5", "#fefcbf", "#fed7d7", "#e9d8fd", "#feebc8"];
let colorIndex = 0;

function changeColor() {
  colorIndex = (colorIndex + 1) % bgColors.length;
  document.getElementById("colorDiv").style.backgroundColor = bgColors[colorIndex];
}

// ─────────────────────────────────────────────
// Q17. validateName() – validate name field
// ─────────────────────────────────────────────
function validateName(name) {
  let nameRegex = /^[a-zA-Z\s]+$/;
  return name.trim() !== "" && nameRegex.test(name);
}

function runValidateName() {
  let name = document.getElementById("in17").value;
  let out = document.getElementById("out17");
  if (validateName(name)) {
    out.textContent = "✅ Valid name: " + name;
    out.className = "output success";
  } else {
    out.textContent = "❌ Invalid name. Only letters and spaces allowed.";
    out.className = "output error";
  }
}

// ─────────────────────────────────────────────
// Q18. showMessage(msg) – display message in div
// ─────────────────────────────────────────────
function showMessage(msg) {
  document.getElementById("out18").textContent = msg;
}

function runShowMessage() {
  let msg = document.getElementById("in18").value;
  if (msg.trim() === "") { showMessage("Please type a message first."); return; }
  showMessage("📢 " + msg);
}

// ─────────────────────────────────────────────
// Q19. Employee Form – function-based validation
// ─────────────────────────────────────────────
function validateEmployee() {
  let name  = document.getElementById("empName").value.trim();
  let email = document.getElementById("empEmail").value.trim();
  let out   = document.getElementById("out19");

  let nameValid  = /^[a-zA-Z\s]+$/.test(name) && name !== "";
  let emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!nameValid && !emailValid) {
    out.textContent = "❌ Both name and email are invalid.";
    out.className = "output error";
  } else if (!nameValid) {
    out.textContent = "❌ Employee name is invalid.";
    out.className = "output error";
  } else if (!emailValid) {
    out.textContent = "❌ Email address is invalid.";
    out.className = "output error";
  } else {
    out.textContent = "✅ Employee submitted: " + name + " | " + email;
    out.className = "output success";
  }
}

// ─────────────────────────────────────────────
// Q20. Find largest number in array
// ─────────────────────────────────────────────
function findLargest(arr) {
  return Math.max(...arr);
}

function runLargest() {
  let input = document.getElementById("in20").value;
  let arr = input.split(",").map(x => parseFloat(x.trim())).filter(x => !isNaN(x));
  if (arr.length === 0) { setOutput("out20", "Please enter a comma-separated list of numbers."); return; }
  setOutput("out20", "Array: [" + arr.join(", ") + "] → Largest: " + findLargest(arr));
}

// ─────────────────────────────────────────────
// Q21. Reverse a string
// ─────────────────────────────────────────────
function reverseString(str) {
  return str.split("").reverse().join("");
}

function runReverse() {
  let str = document.getElementById("in21").value;
  if (str.trim() === "") { setOutput("out21", "Please enter a string."); return; }
  setOutput("out21", "Reversed: " + reverseString(str));
}

// ─────────────────────────────────────────────
// Q22. Count vowels in a string
// ─────────────────────────────────────────────
function countVowels(str) {
  let matches = str.match(/[aeiouAEIOU]/g);
  return matches ? matches.length : 0;
}

function runCountVowels() {
  let str = document.getElementById("in22").value;
  if (str.trim() === "") { setOutput("out22", "Please enter a string."); return; }
  setOutput("out22", "Vowel count in \"" + str + "\": " + countVowels(str));
}

// ─────────────────────────────────────────────
// Q23. Factorial of a number
// ─────────────────────────────────────────────
function factorial(n) {
  if (n < 0) return "undefined";
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

function runFactorial() {
  let n = parseInt(document.getElementById("in23").value);
  if (isNaN(n) || n < 0) { setOutput("out23", "Please enter a non-negative integer."); return; }
  setOutput("out23", n + "! = " + factorial(n));
}

// ─────────────────────────────────────────────
// Q24. Filter even numbers from array
// ─────────────────────────────────────────────
function filterEven(arr) {
  return arr.filter(n => n % 2 === 0);
}

function runFilterEven() {
  let input = document.getElementById("in24").value;
  let arr = input.split(",").map(x => parseInt(x.trim())).filter(x => !isNaN(x));
  if (arr.length === 0) { setOutput("out24", "Please enter a comma-separated list of integers."); return; }
  let evens = filterEven(arr);
  setOutput("out24", "Input: [" + arr.join(", ") + "] → Even numbers: [" + evens.join(", ") + "]");
}
