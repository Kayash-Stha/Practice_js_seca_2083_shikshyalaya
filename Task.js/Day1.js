// Qno.1:Variables and Template Literals
const firstName = "Kayash"
const lastName = "Shrestha"
const greeting = `Hello I am ${firstName} ${lastName}`
console.log(greeting)

// Qno.2:let and const Scope
{
  let city = "Kathmandu"
  console.log(city)
}
{
  const country = "Nepal"
  console.log(country)
}

// Qno.3:Arrow Function Simple
const greet = name => `Hello, ${name}!`
console.log(greet("Indra"))

// Qno.4:Arrow Function with Multiple Parameters
const multiply = (a, b) => a * b
console.log(multiply(6,7))

// Qno.5:Object Destructuring
const person = {
  name: "Prashant",
  age: 25,
  country: "Nepal"
}
const {name,country} =person
console.log(name)
console.log(country)

// Qno.6:Array Destructuring
const numbers = [10, 20, 30, 40]
const [first, second] = numbers
console.log(first)
console.log(second)

// Qno.7:Default Parameters
function sayHello(name = "Prashant") {
  return `Hello, ${name}!`
}
console.log(sayHello())
console.log(sayHello("Indra"))

// Qno.8:Rest Operator (Sum of Numbers)
function sum(...numbers) {
  return numbers.reduce((sum, num) => sum + num, 0)
}
console.log(sum(1, 2, 3, 4))

// Qno.9:Spread Operator with Arrays
const arr1 = [1, 2, 3]
const arr2 = [4, 5]
const mergedArray = [...arr1, ...arr2]
console.log(mergedArray)

// Qno.10:Merge and Destructure Objects
const obj1={a:1,b:2 };
const obj2={c:3,d:4 };
const mergedObject={
  ...obj1,
  ...obj2
};
const {a,d}=mergedObject;
console.log(a);
console.log(d);