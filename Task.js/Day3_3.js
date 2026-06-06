// Qno.1 
const numbers = [1,2,3,4,5]
const doublednums= numbers.map(num=>num*2)
console.log("Given Numbers:")
console.log(numbers)
console.log("Double of Given Numbers:")
console.log(doublednums)

// Qno.2 
const nums=[1,2,3,4,5,6,8]
const evens=nums.filter(num => num % 2 === 0)
console.log("Given Numbers:")
console.log(nums)
console.log("Even Numbers:")
console.log(evens)

// Qno.3
const nums1=[10, 20, 30, 40]
const sum=nums1.reduce((total,num)=>total+num,0)
console.log("Given Numbers:")
console.log(nums1)
console.log("Sum of given numbers:")
console.log(sum);

// Qno.4
const users = [
  { name: "Ram", age: 16 },
  { name: "Hari", age: 20 },
  { name: "Sita", age: 25 }
];
const firstAdult = users.find(user=>user.age>18);
console.log(firstAdult);

// Qno.5
const fruits=["apple", "banana", "orange"]
fruits.forEach((fruit, index) => {
console.log(index, fruit)
})

// Qno.6
const users1 = [
  { name: "Ram", age: 20 },
  { name: "Hari", age: 25 },
  { name: "Sita", age: 30 }
]
const names=users1.map(user => user.name)
console.log(names)

// Qno.7
const products=[
  { name: "Laptop", price: 1000 },
  { name: "Mouse", price: 50 },
  { name: "Keyboard", price: 80 }
]
const affProducts = products.filter(
  product=>product.price<100
)
console.log(affProducts)

// Qno.8

const numbers10=[12,45,7,89,23];
const maxValue=numbers10.reduce(
  (max,num)=>(num>max?num:max)
)
console.log(maxValue)

// Qno.9
const users0 = [
  { name: "Ram", age: 16 },
  { name: "Hari", age: 22 },
  { name: "Sita", age: 19 }
];

const adultNames = users0
  .filter(user => user.age >= 18)
  .map(user => user.name.toUpperCase())
console.log(adultNames)

// Qno.10 
const items = ["Pen", "Book", "Laptop"];
let html = "<ul>";
items.forEach(item => {
  html += `<li>${item}</li>`;
})
html += "</ul>";
console.log(html);