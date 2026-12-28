let members = [
    {
        name: "Hana",
        membershipType: "Premium",
        monthlyFee: 5000,
        expiryDays: 15
    },
    {
        name: "Thilsan",
        membershipType: "Basic",
        monthlyFee: 2500,
        expiryDays: 5
    },
    {
        name: "Fathima",
        membershipType: "Standard",
        monthlyFee: 3500,
        expiryDays: 0
    },
    {
        name: "Rozan",
        membershipType: "Premium",
        monthlyFee: 5000,
        expiryDays: 30
    },
    {
        name: "Aisha",
        membershipType: "Basic",
        monthlyFee: 2500,
        expiryDays: -2
    }
];

let totalIncome = 0;

for (let member of members) {

    console.log("--------------------------");

    console.log("Member Name: " + member.name);
    console.log("Membership Type: " + member.membershipType);
    console.log("Monthly Fee: Rs." + member.monthlyFee);
    console.log("Expiry Days: " + member.expiryDays);

    if (member.expiryDays <= 0) {

        console.log("Status: Membership Expired");

    }
    else if (member.expiryDays < 7) {

        console.log("Status: Membership Expiring Soon");

    }
    else {

        console.log("Status: Membership Active");

    }

    totalIncome = totalIncome + member.monthlyFee;

}

console.log("--------------------------");
console.log("Total Monthly Membership Income: Rs." + totalIncome);