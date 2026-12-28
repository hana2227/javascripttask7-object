let parcels = [
    {
        trackingNumber: "TR101",
        destination: "Colombo",
        weight: 0.5,
        status: "Delivered"
    },
    {
        trackingNumber: "TR102",
        destination: "Kandy",
        weight: 3,
        status: "Pending"
    },
    {
        trackingNumber: "TR103",
        destination: "Galle",
        weight: 7,
        status: "In Transit"
    },
    {
        trackingNumber: "TR104",
        destination: "Ampara",
        weight: 1,
        status: "Pending"
    },
    {
        trackingNumber: "TR105",
        destination: "Jaffna",
        weight: 5,
        status: "Delivered"
    }
];

let pendingParcels = [];

for (let parcel of parcels) {

    console.log("--------------------------");

    console.log("Tracking Number: " + parcel.trackingNumber);
    console.log("Destination: " + parcel.destination);
    console.log("Parcel Weight: " + parcel.weight + " kg");
    console.log("Delivery Status: " + parcel.status);

    let deliveryCharge = 0;

    if (parcel.weight <= 1) {

        deliveryCharge = 250;

    }
    else if (parcel.weight <= 5) {

        deliveryCharge = 500;

    }
    else {

        deliveryCharge = 1000;

    }

    console.log("Delivery Charge: Rs." + deliveryCharge);

    if (parcel.status == "Pending") {

        pendingParcels.push(parcel.trackingNumber);

    }

}

console.log("--------------------------");
console.log("Pending Parcels:");

for (let trackingNumber of pendingParcels) {

    console.log(trackingNumber);

}