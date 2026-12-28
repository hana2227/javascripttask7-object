let customers = [
    {
        name: "Hana",
        policyType: "Life Insurance",
        premiumAmount: 15000,
        duration: 6
    },
    {
        name: "Ahamed",
        policyType: "Health Insurance",
        premiumAmount: 10000,
        duration: 3
    },
    {
        name: "Fathima",
        policyType: "Vehicle Insurance",
        premiumAmount: 8000,
        duration: 0.5
    },
    {
        name: "Mohamed",
        policyType: "Life Insurance",
        premiumAmount: 20000,
        duration: 5
    },
    {
        name: "Aisha",
        policyType: "Health Insurance",
        premiumAmount: 12000,
        duration: 2
    }
];

let totalPremium = 0;

for (let customer of customers) {

    console.log("--------------------------");

    console.log("Customer Name: " + customer.name);
    console.log("Policy Type: " + customer.policyType);
    console.log("Premium Amount: Rs." + customer.premiumAmount);
    console.log("Policy Duration: " + customer.duration + " years");

    if (customer.duration < 1) {

        console.log("Policy Status: Short-Term Policy");

    }
    else if (customer.duration <= 5) {

        console.log("Policy Status: Standard Policy");

    }
    else {

        console.log("Policy Status: Long-Term Policy");

    }

    totalPremium = totalPremium + customer.premiumAmount;

}

console.log("--------------------------");

console.log("Total Premium Collected: Rs." + totalPremium);