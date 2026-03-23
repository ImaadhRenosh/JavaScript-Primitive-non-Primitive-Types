
let student = {
    firstName: "John",
    lastName: "Doe",
    fullName1: ()=>{
        console.log(this.firstName)
    },
    fullName: function(){
        console.log(this.firstName)
    },
    grade: {
        math: "C 1",
        english: "A 1"
    }
}

// Object Destructuring

const {firstName} = student
console.log(firstName)

// let myThis = this
// console.log(myThis)
// console.log(student.fullName())
// console.log(student["firstName"])


// More object examples:

// Computed property names
const propName = "age"
const person = {
  name: "Alice",
  [propName]: 30,
}
console.log("Computed property:", person.age)

// Object.assign() to merge objects
const defaults = { theme: "light", language: "en" }
const options = { language: "fr", debug: true }
const merged = Object.assign({}, defaults, options)
console.log("Merged:", merged)

// Spread syntax for objects
const updated = { ...student, middleName: "Michael" }
console.log("Updated student:", updated)

// Object methods and shorthand property names
function createPoint(x, y) {
  return {
    x,
    y,
    toString() {
      return `(${this.x}, ${this.y})`
    },
  }
}
const point = createPoint(2, 3)
console.log(point.toString())

// Object.keys / Object.values / Object.entries
console.log("Keys:", Object.keys(student))
console.log("Values:", Object.values(student))
console.log("Entries:", Object.entries(student))

// Optional chaining (safe property access)
console.log("Optional chaining:", student?.address?.street)

// Nullish coalescing operator (??)
const userScore = 0
const displayScore = userScore ?? "No score"
console.log("Display score:", displayScore)

// Deep nested destructuring
const {
  grade: { math, english },
} = student
console.log("Math grade:", math)
console.log("English grade:", english)

