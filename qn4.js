let flights = [
    {
        flightNumber: "UL101",
        destination: "Colombo",
        ticketPrice: 15000,
        availableSeats: 10
    },
    {
        flightNumber: "UL202",
        destination: "Dubai",
        ticketPrice: 85000,
        availableSeats: 0
    },
    {
        flightNumber: "UL303",
        destination: "London",
        ticketPrice: 150000,
        availableSeats: 5
    },
    {
        flightNumber: "UL404",
        destination: "India",
        ticketPrice: 25000,
        availableSeats: 8
    },
    {
        flightNumber: "UL505",
        destination: "Malaysia",
        ticketPrice: 45000,
        availableSeats: 3
    }
];

let passengerBudget = 50000;

for (let flight of flights) {

    console.log("--------------------------");

    console.log("Flight Number: " + flight.flightNumber);
    console.log("Destination: " + flight.destination);
    console.log("Ticket Price: Rs." + flight.ticketPrice);
    console.log("Available Seats: " + flight.availableSeats);

    if (flight.availableSeats > 0) {

        if (passengerBudget >= flight.ticketPrice) {

            console.log("Ticket Booking Successful");

        }
        else {

            console.log("Insufficient Budget");

        }

    }
    else {

        console.log("Flight Fully Booked");

    }

}

console.log("--------------------------");
console.log("Available Flights:");

for (let flight of flights) {

    if (flight.availableSeats > 0) {

        console.log(
            flight.flightNumber + " - " +
            flight.destination + " - Rs." +
            flight.ticketPrice
        );

    }

}