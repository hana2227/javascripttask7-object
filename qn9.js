let tables = [
    {
        tableNumber: 1,
        capacity: 2,
        available: true
    },
    {
        tableNumber: 2,
        capacity: 4,
        available: true
    },
    {
        tableNumber: 3,
        capacity: 6,
        available: false
    },
    {
        tableNumber: 4,
        capacity: 4,
        available: true
    },
    {
        tableNumber: 5,
        capacity: 8,
        available: true
    },
    {
        tableNumber: 6,
        capacity: 2,
        available: false
    }
];

let requestedPeople = 5;

let suitableTables = [];

for (let table of tables) {

    if (table.available == true && table.capacity >= requestedPeople) {

        suitableTables.push(table);

    }

}

if (suitableTables.length > 0) {

    console.log("Suitable Tables Available:");

    for (let table of suitableTables) {

        console.log("--------------------------");
        console.log("Table Number: " + table.tableNumber);
        console.log("Seating Capacity: " + table.capacity);
        console.log("Availability: Available");

    }

}
else {

    console.log("No Table Available");

}