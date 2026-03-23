// JavaScript Primitive Data Types

// String
var myName = "Abdullah"
console.log(myName)

myName = 12
// Boolean
var isStudent = true

//Null
var car = null

// Undefined
var car = undefined
car = "Toyota"

// Non Primitive Data Types

// Object

var person = {
    name: "Abdullah",
    age: 20,
    isStudent: true
}

person.name = "Imaad"


// Array
var numbers = [1,2,3,4,5,6,7]

// function
function myfunc(){
    alert("Hello World")
}


let a = 10
a = "Abdul"
console.log(a)


// Var Keyword
var myName = "Abdul"
myName = "Imaad" //You can reassign a value to a variable declared with var

let myAge = 20
myAge = 21 //You can reassign a value to a variable declared with let

const myCity = "Karachi"
//myCity = "Lahore" //You cannot reassign a value to a variable declared with const


// Hoisting
console.log(myVar) 
var myVar = "Hello World" // This will print undefined because of hoisting, the declaration of myVar is hoisted to the top but not the assignment

console.log(myVar) 
let myVar = "Hello World" // This will throw an error because of hoisting, the declaration of myVar is hoisted to the top but not the assignment, and let does not allow access to the variable before it is declared

console.log(myVar) 
const myVar = "Hello World" // This will throw an error because of hoisting, the declaration of myVar is hoisted to the top but not the assignment, and const does not allow access to the variable before it is declared

// Block Scope {}
var myVar = "Hello World"
function myFunc(){
    var myVar = "Abdul"
}

let myVar = "Hello World"
function myFunc(){
    let myVar = "Abdul" // This myVar is only accessible within this function
}

console.log(myVar)


// More variable examples:

// Swap variables using destructuring
let x = 1
let y = 2
;[x, y] = [y, x]
console.log("Swapped:", x, y)

// const object mutation (reference is constant, properties can change)
const settings = { theme: "light" }
settings.theme = "dark"
console.log("Settings:", settings)

// typeof operator
console.log("typeof 42:", typeof 42)
console.log("typeof 'hello':", typeof "hello")
console.log("typeof null:", typeof null)
console.log("typeof undefined:", typeof undefined)

// Null vs undefined
let notAssigned
let explicitlyNull = null
console.log("notAssigned:", notAssigned)
console.log("explicitlyNull:", explicitlyNull)

// Template literal with variable interpolation
const firstName = "Imaad"
const lastName = "Renosh"
console.log(`Full name: ${firstName} ${lastName}`)



