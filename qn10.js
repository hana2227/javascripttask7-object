let customers = [
    {
        name: "Hana",
        dataLimit: 50,
        usedData: 30,
        monthlyFee: 1500
    },
    {
        name: "Ahamed",
        dataLimit: 100,
        usedData: 95,
        monthlyFee: 2000
    },
    {
        name: "Fathima",
        dataLimit: 30,
        usedData: 30,
        monthlyFee: 1200
    },
    {
        name: "Mohamed",
        dataLimit: 50,
        usedData: 60,
        monthlyFee: 1500
    },
    {
        name: "Aisha",
        dataLimit: 100,
        usedData: 120,
        monthlyFee: 2000
    }
];

for (let customer of customers) {

    console.log("--------------------------");

    console.log("Customer Name: " + customer.name);
    console.log("Monthly Data Limit: " + customer.dataLimit + " GB");
    console.log("Used Data: " + customer.usedData + " GB");

    let remainingData = customer.dataLimit - customer.usedData;

    console.log("Remaining Data: " + remainingData + " GB");

    let usagePercentage = (customer.usedData / customer.dataLimit) * 100;

    if (customer.usedData >= customer.dataLimit) {

        console.log("Status: Data Limit Reached");

    }
    else if (usagePercentage > 90) {

        console.log("Status: Data Limit Almost Reached");

    }
    else {

        console.log("Status: Data Available");

    }

    let additionalCharge = 0;

    if (customer.usedData > customer.dataLimit) {

        let exceededData = customer.usedData - customer.dataLimit;

        additionalCharge = exceededData * 100;

    }

    let finalBill = customer.monthlyFee + additionalCharge;

    console.log("Monthly Subscription Fee: Rs." + customer.monthlyFee);
    console.log("Additional Charge: Rs." + additionalCharge);
    console.log("Final Monthly Bill: Rs." + finalBill);

}