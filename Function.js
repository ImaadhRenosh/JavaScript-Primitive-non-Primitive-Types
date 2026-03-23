function nameOfFunction(paramerter){
    //code
}

nameOfFunction()


function sumVal(val1, val2){
    return val1 + val2
}

console.log(sumVal(4, 5))


//Function Expresion

const multiplyVal = function(val1, val2){ 
    return val1 * val2
}

// Arrow Function

const subtractVal = (val1, val2)=>{
    return val1-val2
}

const subtractVal2 = (val1, val2)=> val1-val2



console.log(subtractVal(40, 30))
console.log(subtractVal2(40, 30))


// More function examples:

// Default parameters
function greet(name = "Guest") {
  return `Hello, ${name}!`
}
console.log(greet())
console.log(greet("Imaad"))

// Rest parameters & spread operator
function sumAll(...nums) {
  return nums.reduce((total, n) => total + n, 0)
}
console.log("Sum all:", sumAll(1, 2, 3, 4, 5))

// Higher-order function (function returning function)
function makeMultiplier(factor) {
  return function (value) {
    return value * factor
  }
}
const triple = makeMultiplier(3)
console.log("Triple 5:", triple(5))

// Callback function example
function doOperation(a, b, operation) {
  return operation(a, b)
}
console.log(
  "Do operation (add):",
  doOperation(10, 20, (x, y) => x + y)
)

// IIFE (Immediately Invoked Function Expression)
;(function () {
  console.log("IIFE running")
})()

// Recursive function (factorial)
function factorial(n) {
  if (n <= 1) return 1
  return n * factorial(n - 1)
}
console.log("Factorial 5:", factorial(5))
