var num = parseFloat(prompt("Enter a positive number:"));

console.log("Number: " + num );
console.log("Round off: " + Math.round(num) );
console.log("Floor value: " + Math.floor(num) );
console.log("Ceil value: " + Math.ceil(num) );



var b = parseFloat(prompt("Enter a negative floating number:"));

console.log("Number: " + b );
console.log("Round off: " + Math.round(b) );
console.log("Floor value: " + Math.floor(b) );
console.log("Ceil value: " + Math.ceil(b) );




var c = parseFloat(prompt("Enter a number:"));
console.log("Absolute value: " + Math.abs(c));



var f = Math.floor(Math.random() * 6) + 1;
console.log("f value: " + f);


var e = Math.random() < 0.5 ? "Heads" : "Tails";
console.log("Coin e Result: " + e);


var t = Math.floor(Math.random() * 100) + 1;
console.log("Random Number: " + t);


var j = prompt("Enter your weight:");
var g = parseFloat(j);

console.log("Your weight is: " + g + " kgs");
