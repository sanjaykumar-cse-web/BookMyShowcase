
// EVENT TICKET PRICE DETAILS

let eventPrices = {

    "Concert": 500,

    "Movie": 200,

    "Sports": 350,

    "Comedy Show": 300,

    "Cultural Festival": 250,

    "DJ Night": 400

};


// GET HTML ELEMENTS

let eventType = document.getElementById("eventType");

let ticketCount = document.getElementById("ticketCount");


// CALCULATE TOTAL PRICE

function calculateBooking() {

    let selectedEvent = eventType.value;

    let quantity = Number(ticketCount.value);

    let price = eventPrices[selectedEvent] || 0;

    let total = price * quantity;


    document.getElementById("singlePrice").innerText =
        "₹" + price;


    document.getElementById("totalPrice").innerText =
        "₹" + total;

}


// UPDATE PRICE WHEN EVENT CHANGES

eventType.addEventListener("change", calculateBooking);


// UPDATE PRICE WHEN TICKET QUANTITY CHANGES

ticketCount.addEventListener("input", calculateBooking);


// SELECT EVENT FROM EVENT CARD

function selectEvent(eventName) {

    eventType.value = eventName;

    calculateBooking();

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });

}


// SEARCH EVENTS

function searchEvents() {

    let searchText = document
        .getElementById("searchInput")
        .value.toLowerCase();

    let cards = document.querySelectorAll(".event-card");

    let found = false;

    cards.forEach(function(card) {

        let eventName = card
            .querySelector("h3")
            .innerText.toLowerCase();

        if (eventName.includes(searchText)) {

            card.style.display = "block";

            found = true;

        } else {

            card.style.display = "none";

        }

    });

    if (!found) {

        alert("No matching events found!");

    }

}


// BOOKING FORM SUBMISSION

document.getElementById("bookingForm")
.addEventListener("submit", function(event) {

    event.preventDefault();


    // GET CUSTOMER DETAILS

    let name = document
        .getElementById("customerName")
        .value.trim();

    let email = document
        .getElementById("email")
        .value.trim();

    let selectedEvent = eventType.value;

    let quantity = Number(ticketCount.value);


    // VALIDATE INPUTS

    if (name === "" || email === "" ||
        selectedEvent === "" ||
        !Number.isInteger(quantity) ||
        quantity < 1 || quantity > 10) {

        alert("Please enter valid booking details!");

        return;

    }


    // CALCULATE TOTAL

    let price = eventPrices[selectedEvent];

    let total = price * quantity;


    // STORE BOOKING INFORMATION

    sessionStorage.setItem("customerName", name);

    sessionStorage.setItem("customerEmail", email);

    sessionStorage.setItem("eventType", selectedEvent);

    sessionStorage.setItem("ticketCount", quantity);

    sessionStorage.setItem("bookingAmount", total);


    // REDIRECT TO CONFIRMATION PAGE

    window.location.href = "confirmation.html";

});
