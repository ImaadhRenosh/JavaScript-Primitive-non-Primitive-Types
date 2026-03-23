const { number } = require("zod")

firstFruits = ["Mango", "Banana", "Kewi", "Orange"]

console.log(firstFruits.length)
firstFruits.push("Guava")
firstFruits[5]= "Melon"

console.log(firstFruits)
// console.log(firstFruits.sort())
console.log(firstFruits.pop())

console.log(firstFruits)


console.log(firstFruits.slice(1,3))

secondFruit = ["Apple", "Lemon"]

console.log("Third Array:", firstFruits.concat(secondFruit))

console.log(firstFruits.shift()) // removes the first array element and "shifts" all other elements to a lower index.







// Spread Operator ...
thirdFruit = [...secondFruit, "Avocado"]
console.log(thirdFruit)

// Destructuring
let ele1
let ele2
[ele1, ele2] = firstFruits

console.log(ele1, ele2)


// Array Iteration method

for (let x of firstFruits){
    console.log("Print", x)
}


firstFruits.map(myFunc)

function myFunc(value, index, arr){
 console.log(value)
 console.log(index)
 console.log(arr)

}

// ,every() myFunc(value, index, arr)
// firstFruits.every()
numbers = [200, 102, 20]
const myFunci = (value, index, arr) => {
  return value > 30
}

let myAns = numbers.filter(myFunci)
console.log(myAns)
// .reduce myFunc(total, value, index, arr)
// .filter() myFunc(value, index, arr)
// .some() myFunc(value, index, arr)

// More array examples:

// find() - returns the first element that matches the predicate
const foundFruit = firstFruits.find((fruit) => fruit.startsWith("M"))
console.log("Found fruit starting with M:", foundFruit)

// includes() - checks if an element exists in the array
console.log("Includes Banana?", firstFruits.includes("Banana"))

// indexOf() / lastIndexOf()
console.log("Index of Orange:", firstFruits.indexOf("Orange"))

// splice() - add/remove elements at any position
const removed = firstFruits.splice(1, 2, "Pineapple", "Papaya")
console.log("Removed with splice:", removed)
console.log("After splice:", firstFruits)

// join() - create a string from array elements
console.log("Joined:", firstFruits.join(" - "))

// reverse() - reverse the array in place
const reversed = [...firstFruits].reverse() // copy firstFruits first to keep original order
console.log("Reversed copy:", reversed)

// Array.isArray()
console.log("Is firstFruits an array?", Array.isArray(firstFruits))

// flat() - flatten nested arrays
const nested = ["Apple", ["Banana", ["Cherry"]], "Date"]
console.log("Flattened once:", nested.flat())
console.log("Flattened fully:", nested.flat(2))

// flatMap() - map then flatten
const sentences = ["I love", "I use"]
const words = sentences.flatMap((s) => s.split(" "))
console.log("FlatMap words:", words)

// from() and of()
const fromString = Array.from("Hello")
console.log("Array.from string:", fromString)
const ofArray = Array.of(1, 2, 3)
console.log("Array.of:", ofArray)

// fill() - fill array with a value
const filled = new Array(5).fill(0)
console.log("Filled array:", filled)

// copyWithin() - copy part of array within itself
const copied = ["a", "b", "c", "d", "e"]
console.log("CopyWithin result:", copied.copyWithin(2, 0, 2))

// reduce() - sum example
const sum = numbers.reduce((total, value) => total + value, 0)
console.log("Sum of numbers:", sum)

// forEach() - iterating with a callback
firstFruits.forEach((fruit, idx) => console.log(`forEach ${idx}:`, fruit))

