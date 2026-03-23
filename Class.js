// class allUniversity {

const { Ban } = require("lucide-react")

    
//    myNmae = "Abdul"
//     constructor(studentName){
//         this.studentNa = studentName
//     }

//     shBranch(){
//         console.log("my name is" + this.studentNa)
//     }
//     ukBranch(){
//         this.shBranch()
//     }

//     allActivities = this.ukBranch()

// }


// obj = new allUniversity("Imaadh")
// obj.shBranch()



class Bank {

    constructor(name, balance=0){
        this.name = name
        this.balance = balance
    }


    deposite(amount){
        this.balance += amount
         return `You deposited ${amount}`
    }

    withdraw(amount){
        if(this.balance>amount){
            this.balance-=amount
             return `Done`
        }else{
            return `You dont have up to ${amount}`
        }
        
    }

    checkBalance(){
        return this.balance
 
    }
}


export class UkBranch extends Bank {

    constructor(name, balance, addInterest=0){
        super(name, balance)
        
        this.addInt = addInterest
    }

    addIntrest(){
        if(this.balance>1000){
            this.balance += 25
            this.addInt +=25
            return `You have earn ${this.addInt}$ Interest`
        }else{
            return "You are not qualify for Interest"
        }
    }
}

const user = new UkBranch("Imaadh", 500)

console.log(user.deposite(400))

console.log(user.withdraw(200))
console.log(user.balance)
console.log(user.addIntrest())


// More class examples:

// Static methods and properties
class MathHelpers {
  static pi = 3.14159
  static circleArea(radius) {
    return MathHelpers.pi * radius * radius
  }
}

console.log("Circle area (r=2):", MathHelpers.circleArea(2))
console.log("Static PI:", MathHelpers.pi)

// Getters and setters
class Person {
  constructor(firstName, lastName) {
    this.firstName = firstName
    this.lastName = lastName
  }

  get fullName() {
    return `${this.firstName} ${this.lastName}`
  }

  set fullName(value) {
    const [first, last] = value.split(" ")
    this.firstName = first
    this.lastName = last
  }
}

const p = new Person("Jane", "Doe")
console.log("Full name:", p.fullName)
p.fullName = "Janet Smith"
console.log("Updated firstName:", p.firstName)

// Private fields and methods (ES2022)
class Secret {
  #secretValue = 42

  getSecret() {
    return this.#secretValue
  }

  #hidden() {
    return "hidden"
  }

  reveal() {
    return this.#hidden()
  }
}

const secret = new Secret()
console.log("Secret value:", secret.getSecret())
console.log("Reveal method:", secret.reveal())

// Class expression
const DynamicClass = class {
  constructor(value) {
    this.value = value
  }
  show() {
    return `Value: ${this.value}`
  }
}

const dyn = new DynamicClass(123)
console.log(dyn.show())

// Mixins (simple example)
const CanEat = (Base) =>
  class extends Base {
    eat() {
      return `${this.name} is eating`
    }
  }

class Animal {
  constructor(name) {
    this.name = name
  }
}

class Dog extends CanEat(Animal) {}
const dog = new Dog("Buddy")
console.log(dog.eat())
