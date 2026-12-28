let movies = [
    {
        name: "Avatar",
        availableSeats: 20,
        ticketPrice: 1000,
        showTime: 15
    },
    {
        name: "Leo",
        availableSeats: 0,
        ticketPrice: 1200,
        showTime: 18
    },
    {
        name: "Jawan",
        availableSeats: 15,
        ticketPrice: 900,
        showTime: 14
    },
    {
        name: "KGF",
        availableSeats: 10,
        ticketPrice: 1500,
        showTime: 20
    },
    {
        name: "Vikram",
        availableSeats: 5,
        ticketPrice: 1100,
        showTime: 17
    }
];

let requestedTickets = 3;

for (let movie of movies) {

    console.log("--------------------------");

    console.log("Movie Name: " + movie.name);
    console.log("Available Seats: " + movie.availableSeats);
    console.log("Ticket Price: Rs." + movie.ticketPrice);
    console.log("Show Time: " + movie.showTime + ":00");

    if (movie.availableSeats > 0) {

        if (movie.availableSeats >= requestedTickets) {

            let ticketPrice = movie.ticketPrice;

            if (movie.showTime < 18) {

                ticketPrice = ticketPrice - (ticketPrice * 10 / 100);

            }

            let totalCost = ticketPrice * requestedTickets;

            console.log("Booking Successful");
            console.log("Tickets: " + requestedTickets);
            console.log("Price Per Ticket: Rs." + ticketPrice);
            console.log("Total Ticket Cost: Rs." + totalCost);

        }
        else {

            console.log("Not Enough Seats Available");

        }

    }
    else {

        console.log("House Full");

    }

}