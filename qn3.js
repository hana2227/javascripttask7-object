let customers = [
    {
        name: "Hana",
        units: 25
    },
    {
        name: "Ahamed",
        units: 60
    },
    {
        name: "Fathima",
        units: 100
    },
    {
        name: "Mohamed",
        units: 150
    },
    {
        name: "Aisha",
        units: 250
    }
];

for (let customer of customers) {

    console.log("--------------------------");

    console.log("Customer Name: " + customer.name);
    console.log("Units Consumed: " + customer.units);

    let bill = 0;

    if (customer.units <= 30) {

        bill = customer.units * 10;

    }
    else if (customer.units <= 100) {

        bill = (30 * 10) + ((customer.units - 30) * 15);

    }
    else {

        bill = (30 * 10) + (70 * 15) + ((customer.units - 100) * 20);

    }

    console.log("Electricity Bill: Rs." + bill);

    let surcharge = 0;

    if (bill > 2000) {

        surcharge = bill * 5 / 100;

    }

    let finalBill = bill + surcharge;

    console.log("Surcharge: Rs." + surcharge);
    console.log("Final Bill: Rs." + finalBill);

}