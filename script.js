/*
WEB U1B1 + U1B2 Practice
Strings + Numbers (NO functions)
*/

console.log("\n=== PART A: Variables + typeof ===\n");

let firstName = "Julian";
let lastName = "Pierre";
let gradeLevel = 11;

console.log("firstName: " + firstName + " | type: " + typeof firstName);
console.log("lastName: " + lastName + " | type: " + typeof lastName);
console.log("gradeLevel: " + gradeLevel + " | type: " + typeof gradeLevel);


console.log("\n=== PART B: Building strings ===\n");

let fullName = firstName + " " + lastName;
let username = (firstName[0] + lastName).toLowerCase();

console.log("Full name: " + fullName);
console.log("Username: " + username);


console.log("\n=== PART C: String skills ===\n");

console.log("Length: " + fullName.length);
console.log("All caps: " + fullName.toUpperCase());
console.log("Last char: " + fullName[fullName.length - 1]);
console.log("Includes space: " + fullName.includes(" "));
console.log("With hyphens: " + fullName.replace(" ", "-"));


console.log("\n=== PART D: Numbers + math ===\n");

let pencilsSold = 17;
let pencilPrice = 0.25;
let notebooksSold = 6;
let notebookPrice = 2.0;

let subtotal = (pencilsSold * pencilPrice) + (notebooksSold * notebookPrice);
let taxRate = 0.07;
let taxAmount = subtotal * taxRate;
let total = subtotal + taxAmount;

console.log("Subtotal: $" + subtotal.toFixed(2));
console.log("Tax: $" + taxAmount.toFixed(2));
console.log("Total: $" + total.toFixed(2));


console.log("\n=== PART E: Converting strings to numbers ===\n");

const inputA = "12";
const inputB = "5.5";

let numA = Number(inputA);
let numB = Number(inputB);

console.log(numA + numB);
console.log(inputA + inputB);
console.log("typeof inputA: " + typeof inputA);
console.log("typeof numA: " + typeof numA);

console.log(Math.round(numB));
console.log(Math.floor(numB));
console.log(Math.ceil(numB));
