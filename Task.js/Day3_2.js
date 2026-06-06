// Qno. 1
const colors=["red", "purple", "blue", "orange", "violet"]
console.log(colors[2])

// Qno.2 
const book={
    title:"The Alchemist",
    author:"James",
    pages:208,
    pubyear:2000
}
console.log(book)

// Qno.3 
const Upbook={
    ...book,
    isread:"True"
}
console.log(book)
console.log(Upbook)

// Qno.4 
const student=[
    {Name:"Kayash",Grade:"A+"},
    {Name:"Indra",Grade:"A+"},
    {Name:"Prashant",Grade:"A+"}
]
console.log(student)

// Qno.5 
const company={
    name:"Tech",
    location:{
        city:"Kathmandu",
        country:"Nepal"
    },
    employees:["Ram","Hari","Shyam"]
}
console.log(company)

// Qno. 6
let nums=[10,20,30]
let newnums= nums.map(num=>num+5)
console.log(newnums)

// Qno.7 
const car={
    brand:"Toyota",
    model:"Corolla"
}
const upcar={
    ...car,
    color:"Red"
}
console.log(car)
console.log(upcar)

// Qno.8 
const shoppingList=["Milk", "Bread", "Eggs"];
const updatedShoppingList=["Apples", ...shoppingList];
console.log(shoppingList)
console.log(updatedShoppingList);

// Qno.9
const profile={
  name: "Kayash Stha",
  age: 18,
  address: {
    city: "Kathmandu",
    country: "Nepal"
  }
}
console.log(profile);

// Qno.10
const products=[
  { id: 1, name: "Laptop", price: 800000, category: "Electronics" },
  { id: 2, name: "Phone", price: 500000, category: "Electronics" },
  { id: 3, name: "Book", price: 2000, category: "Education" }
]
const productSummary=products.map(({name,price})=>({
  name,
  price
}))
console.log(productSummary);