
// for (startValue, condition, increment){
//     //Do something
// }
for(let i = 0; i<6; i++){
    console.log("Happy", i)
}



let z = 0

while(z < 6){
    console.log(z);
    z++
}


let studentNames = ["Aisha", "Maryam", "Fatima", "Sebila"]

let startVal = 0
console.log(studentNames.length)
// for (startVal; studentNames.length <5; startVal++){
//     console.log(studentNames[startVal])
// }


// More loop examples:

// for...of (iterating over iterable values)
for (const name of studentNames) {
  console.log("for...of:", name)
}

// for...in (iterating over object/array indices)
const studentScores = { Aisha: 90, Maryam: 85, Fatima: 78, Sebila: 92 }
for (const key in studentScores) {
  console.log(`${key} scored ${studentScores[key]}`)
}

// do...while loop
let count = 0

do {
  console.log("do...while count:", count)
  count++
} while (count < 3)

// break and continue
for (let i = 0; i < 10; i++) {
  if (i === 5) {
    console.log("Breaking at 5")
    break
  }
}

for (let i = 0; i < 5; i++) {
  if (i === 2) {
    console.log("Skipping 2")
    continue
  }
  console.log("Loop i:", i)
}

// Array iteration methods (alternative to loops)
studentNames.forEach((student, idx) => {
  console.log(`forEach ${idx}:`, student)
})

const upperNames = studentNames.map((n) => n.toUpperCase())
console.log("Mapped to upper-case:", upperNames)

const longNames = studentNames.filter((n) => n.length > 5)
console.log("Filtered long names:", longNames)
