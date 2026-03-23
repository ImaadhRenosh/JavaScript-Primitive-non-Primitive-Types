let text = "Imaadh Renosh";

console.log(text.length) 
console.log(text.toUpperCase())
console.log(text.toLowerCase())   
console.log(text.charAt(0)) // Get the character at index 0
console.log(text.indexOf("a")) // Get the index of the first occurrence of "a"
console.log(text.lastIndexOf("a")) // Get the index of the last occurrence of "a"


// More string examples:

// substring, slice, and substr
console.log("substring(2, 7):", text.substring(2, 7))
console.log("slice(2, 7):", text.slice(2, 7))
console.log("substr(2, 7):", text.substr(2, 7))

// includes, startsWith, endsWith
console.log("Includes 'Ren':", text.includes("Ren"))
console.log("Starts with 'Ima':", text.startsWith("Ima"))
console.log("Ends with 'osh':", text.endsWith("osh"))

// trim, padStart, padEnd
const padded = "42".padStart(5, "0")
console.log("Padded start:", padded)
console.log("Trim:", "   hello   ".trim())

// repeat and split
console.log("Repeat:", "hi ".repeat(3))
console.log("Split:", text.split(" "))

// template literals
const firstName = "Imaadh"
const lastName = "Renosh"
console.log(`Full name: ${firstName} ${lastName}`)

// String normalization
const accented = "café"
console.log("Normalized NFC:", accented.normalize("NFC"))
console.log("Normalized NFD:", accented.normalize("NFD"))

// Regular expressions
const regex = /Ren/gi
console.log("Regex test:", regex.test(text))
console.log("Regex match:", text.match(regex))

