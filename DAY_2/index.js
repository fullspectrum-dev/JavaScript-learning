const shopName = "Sanjay Mart"
const productName = "Mackbook Pro"
const productPrice = 250000

let openingStockQuantity = 10
let soldQuantity = 5
let remainingStock = openingStockQuantity-soldQuantity
let totalRevenue = 99999

console.table({
    shopName,
    productName,
    productPrice,
    openingStockQuantity,
    soldQuantity,
    remainingStock,
    totalRevenue
});