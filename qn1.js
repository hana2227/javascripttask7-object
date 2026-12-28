let vehicles = [
    {
        name: "Toyota",
        pricePerDay: 5000,
        available: true,
        rentalDays: 5
    },
    {
        name: "Honda",
        pricePerDay: 4000,
        available: true,
        rentalDays: 10
    },
    {
        name: "BMW",
        pricePerDay: 12000,
        available: false,
        rentalDays: 8
    },
    {
        name: "Suzuki",
        pricePerDay: 3500,
        available: true,
        rentalDays: 3
    },
    {
        name: "Benz",
        pricePerDay: 15000,
        available: false,
        rentalDays: 12
    }
];

for (let vehicle of vehicles) {

    console.log("--------------------------");
    console.log("Vehicle Name: " + vehicle.name);
    console.log("Price Per Day: Rs." + vehicle.pricePerDay);
    console.log("Rental Days: " + vehicle.rentalDays);

    if (vehicle.available == true) {

        console.log("Availability: Available");

        let totalCost = vehicle.pricePerDay * vehicle.rentalDays;

        let discount = 0;

        if (vehicle.rentalDays > 7) {

            discount = totalCost * 15 / 100;

        }

        let finalCost = totalCost - discount;

        console.log("Total Cost: Rs." + totalCost);
        console.log("Discount: Rs." + discount);
        console.log("Final Rental Cost: Rs." + finalCost);

    } 
    else {

        console.log("Availability: Not Available");
        console.log("Vehicle Not Available");

    }

}