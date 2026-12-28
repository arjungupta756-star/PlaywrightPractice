

//assignment 1
let Expenses = [12,45,3,11,49];

let sum = Expenses.reduce((sum,mark)=>sum+mark,0)
console.log(sum);

Expenses.sort((a,b)=>a-b)

console.log(Expenses);

console.log("Lowest amount=", Expenses[0])
console.log("Highest amount=", Expenses[4])


//Assignment 2

let studentNames = ["Arjun","Pakhi","Meenu"]
studentNames.unshift("Raj")
console.log(studentNames)
studentNames.pop();
console.log(studentNames)


studentNames.sort();
console.log(studentNames)

//Assignment 3

let productPrices = [100,25,123,55]
let discountedPrices = productPrices.map(price=>price*0.9)
console.log(discountedPrices)

let affordableProducts = discountedPrices.filter(price=>price<50)
console.log(affordableProducts)


let sumFinal = affordableProducts.reduce((sum, price)=>sum+price,0)
console.log(sumFinal)
