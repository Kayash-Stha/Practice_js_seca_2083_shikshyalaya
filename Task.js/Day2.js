// Qno.1
const user={
  name:"Ram",
  login() {
    console.log(`${this.name} logged in.`)
  }
}
user.login()

// Qno..2
const button={
  label: "Submit",
  click(){
    console.log(this.label)
  }
}
const handleClick=button.click
handleClick()

// Qno.3
const button1= {
  label: "Submit",
  click1() {
    console.log(this.label)
  }
}
const handleClick1= button1.click1.bind(button1)
handleClick1()

// Qno.5
class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }
  getInfo() {
    return `${this.name} - Rs.${this.price}`;
  }
}
const laptop = new Product("Laptop", 1200000)
console.log(laptop.getInfo())

// Qno.6
class Product1 {
  constructor(name, price) {
    this.name = name
    this.price = price
  }
}
class FoodProduct extends Product1 {
  constructor(name, price, expiryDate) {
    super(name, price)
    this.expiryDate = expiryDate
  }
}
const milk = new FoodProduct("Milk", 60, "2026-12-31")
console.log(milk)

// Qno.7
function fetchSettings() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        theme: "dark",
        language: "English"
      })
    }, 2000)
  })
}
fetchSettings().then(settings => {
  console.log(settings)
})

// Qno.8
function fetchUsers() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { name: "Prashant" },
        { name: "Kayash" }
      ]);
    }, 1000);
  });
}

async function getUsers() {
  const users = await fetchUsers();
  console.log(users)
}
getUsers()

// Qno.9
function fetchUsers() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      Math.random() > 0.5
        ? resolve([{ name: "Abraham" }, { name: "Lincoln" }])
        : reject("Failed to fetch users")
    }, 1000)
  })
}
async function getUsers() {
  try {
    const users = await fetchUsers()
    console.log(users)
  } catch (error) {
    console.log("Sorry, unable to load users.")
  }
}
getUsers()