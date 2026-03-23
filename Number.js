let num = 40
let num2 = 40.123

console.log(typeof (num))
console.log(num2.toFixed(2))
console.log(num2.toPrecision(4))
console.log(num2.toExponential(2))
console.log(num2.valueOf())


// More number examples:

// Parsing strings to numbers
console.log("parseInt:", parseInt("123px"))
console.log("parseFloat:", parseFloat("12.34abc"))

// Checking NaN and finite
console.log("NaN check:", Number.isNaN(NaN))
console.log("Finite check:", Number.isFinite(1 / 0))

// Math utilities
console.log("Math.round(4.6):", Math.round(4.6))
console.log("Math.floor(4.6):", Math.floor(4.6))
console.log("Math.ceil(4.1):", Math.ceil(4.1))
console.log("Math.sqrt(16):", Math.sqrt(16))
console.log("Math.pow(2, 5):", Math.pow(2, 5))
console.log("Math.random():", Math.random())

// Number constants
console.log("MAX_SAFE_INTEGER:", Number.MAX_SAFE_INTEGER)
console.log("MIN_SAFE_INTEGER:", Number.MIN_SAFE_INTEGER)
console.log("EPSILON:", Number.EPSILON)

// toLocaleString for formatting
const amount = 1234567.89
console.log("US locale:", amount.toLocaleString("en-US"))
console.log("DE locale:", amount.toLocaleString("de-DE"))

