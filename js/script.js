'use strict'
let price = Number(prompt("Enter the initial price of the product"));
let sales = Number(prompt("Enter the sales percentage:10 15 20"));
if (isNaN(price)) {
    alert("Input error");
} else if (price < 0) {
    alert("Input error");
} else if (isNaN(sales)) {
    alert("Input error");
} else if (sales < 0) {
    alert("Input error");
} else {
    let salesPrice = price * (1 - sales / 100);
    alert("Initial price: " + price + " USD, sales: " + sales + "%. Price with discount: " + salesPrice + " USD.");
}