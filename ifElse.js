if(condition){
//code
}
else if(condition){}
else{

}

if(condition){
//code
}
else if(condition){}
else{

}


// More if/else examples:

const score = 85
if (score >= 90) {
  console.log("Grade: A")
} else if (score >= 80) {
  console.log("Grade: B")
} else if (score >= 70) {
  console.log("Grade: C")
} else {
  console.log("Grade: D or below")
}

// Ternary operator (conditional expression)
const age = 21
const canVote = age >= 18 ? "Yes" : "No"
console.log("Can vote?", canVote)

// Nested conditions
const num = 0
if (num > 0) {
  console.log("Positive")
} else if (num < 0) {
  console.log("Negative")
} else {
  console.log("Zero")
}

// Using logical operators in conditions
const isMember = true
const hasDiscountCode = false
if (isMember && hasDiscountCode) {
  console.log("Apply member discount")
} else if (isMember || hasDiscountCode) {
  console.log("Apply basic discount")
} else {
  console.log("No discount")
}

// Early return to simplify conditionals
function getStatus(value) {
  if (value == null) return "No value"
  if (value === "") return "Empty string"
  return "Has value"
}

console.log(getStatus(null))
console.log(getStatus(""))
console.log(getStatus("Hello"))
