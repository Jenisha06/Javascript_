//07
//nums
const gameScore = 250;

const balance = new Number(1000); // creates a Number object
console.log(balance); // output : [Number: 1000]
console.log(typeof balance); // output : object
console.log(balance.toString()); // output : "1000"
console.log(balance.toFixed(2)); // output : "1000.00"
console.log(Number.isInteger(gameScore)); // output : true

const num = 1.45567;
console.log(num.toFixed(2)); // output : "1.46"
console.log(num.toPrecision(6)); // output : "1.45567"

const hundereds = 1000000;
console.log(hundereds.toLocaleString("en-IN")); // output : "10,00,000"
console.log(hundereds.toLocaleString()); // output : "1,000,000" (default is en-US)



//math
console.log(Math.PI); // output : 3.141592653589793
const area = 7.7;
console.log(Math.abs(-7.7)); // output : 7.7
console.log(Math.round(area)); // output : 8
console.log(Math.floor(area)); // output : 7
console.log(Math.ceil(area)); // output : 8
console.log(Math.min(2,34,5,1,-5,100)); // output : -5
console.log(Math.max(2,34,5,1,-5,100)); // output : 100
console.log(Math.random()); // output : random number between 0 and 1
console.log(Math.floor(Math.random() * 10) + 1); // output : random number between 1 and 10
console.log(Math.sqrt(64)); // output : 8
console.log(Math.pow(2,5)); // output : 32 (2 to the power 5)
