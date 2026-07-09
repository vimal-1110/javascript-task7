// Task 1: Employee Salary Dashboard

const employees = [
    { id: 1, name: "a", salary: 45000 },
    { id: 2, name: "b", salary: 65000 },
    { id: 3, name: "c", salary: 120000 },
    { id: 4, name: "d", salary: 75000 },
    { id: 5, name: "e", salary: 50000 }
];

const Names = employees.map(employee => employee.name)
console.log("Employee Names:", Names)

const highSalary = employees.filter(employee => employee.salary > 50000)
console.log("Employees HighSalary:", highSalary)

const first = employees.find(employee => employee.salary > 100000)
console.log("First Employee Salary > ₹100000:", first)

const totalExpense = employees.reduce((total, employee) => total + employee.salary, 0)
console.log("Total Salary Expense: ₹" + totalExpense)

//Task 2: E-Commerce Cart Management

const cart1 = ["Laptop", "Mouse"]
const cart2 = ["Keyboard", "Headphones"]

let merge = [...cart1, ...cart2]
console.log("Merge cart:", merge)

let addnew = [...merge, "Phone"]
console.log("Orginal coart:", merge)
console.log("Update cart:", addnew)

function checkout(...products) {
    console.log("Received:", products)
    console.log("Total products:", products.length)
}

checkout(...addnew)

//Task 3: Student Report Card

let student = {
    name: "ram",
    department: "computer science",
    mark: [70, 80, 75, 87, 85]
}
let { name, department, mark } = student

let [mark1, mark2, mark3] = mark

let totalmarks = mark.reduce((total, mark) => total + mark, 0)
let avgmark = totalmarks / mark.length

console.log("student name:", name)
console.log("Department:", department)
console.log("fisrt three subject mark:", mark1, mark2, mark3)
console.log("Total mark:", totalmarks)
console.log("Average mark:", avgmark.toFixed(2))

//Task 4: Product Search System

let product = " Bluetooth Headphonne"
let searchtext = "bluetooth"
searchtext = searchtext.trim()

let keyword = searchtext.toLowerCase()
let isfound = product.toLowerCase().includes(keyword)

console.log("search keyword:", keyword)
console.log("product Found:", isfound)

let hightedproduct = product.replace(/Bluetooth/i, "[Bluetooth]")

console.log("Highlighted Product:", hightedproduct)

//Task 5: Movie Collection Manager

let movies=["leo","singam","siruthai","puli"]
movies.push("singam II")
movies.pop()
movies.shift()
movies.unshift("singam III")
movies.splice(2,1,"leo")
let ratings = [8.8, 7.9, 9.0, 8.6, 8.4]
ratings.sort((a, b) => b - a)
console.log(ratings)
console.log(movies)
let movieExists = movies.includes("leo")
console.log(movieExists)