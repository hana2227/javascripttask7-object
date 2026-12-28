let products = [
    {
        name: "Laptop",
        stock: 10,
        minimumStock: 5,
        price: 150000
    },
    {
        name: "Mouse",
        stock: 3,
        minimumStock: 5,
        price: 2500
    },
    {
        name: "Keyboard",
        stock: 0,
        minimumStock: 4,
        price: 5000
    },
    {
        name: "Monitor",
        stock: 8,
        minimumStock: 5,
        price: 45000
    },
    {
        name: "Headphone",
        stock: 2,
        minimumStock: 6,
        price: 7500
    },
    {
        name: "Printer",
        stock: 6,
        minimumStock: 3,
        price: 35000
    }
];

let restockProducts = [];

for (let product of products) {

    console.log("--------------------------");

    console.log("Product Name: " + product.name);
    console.log("Stock Quantity: " + product.stock);
    console.log("Minimum Stock: " + product.minimumStock);
    console.log("Price: Rs." + product.price);

    if (product.stock == 0) {

        console.log("Status: Out of Stock");

    }
    else if (product.stock < 5) {

        console.log("Status: Critical Stock");

    }
    else {

        console.log("Status: Stock Available");

    }

    if (product.stock < product.minimumStock) {

        restockProducts.push(product.name);

    }

}

console.log("--------------------------");
console.log("Products Need Restocking:");

for (let productName of restockProducts) {

    console.log(productName);

}