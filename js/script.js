/* =========================================
   HAFSA FARHEEN GRAND HOTEL
   MAIN JAVASCRIPT
========================================= */


/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        navMenu.classList.toggle("active");

        menuToggle.textContent =
            navMenu.classList.contains("active") ? "✕" : "☰";

    });

}


/* =========================================
   2. CURRENT YEAR
========================================= */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* =========================================
   3. ROOM PRICES
========================================= */

const roomPrices = {
    deluxe: 3500,
    premium: 5000,
    suite: 8000,
    family: 6500,
    executive: 5500,
    presidential: 12000
};

const roomNames = {
    deluxe: "Deluxe Room",
    premium: "Premium Room",
    suite: "Luxury Suite",
    family: "Family Room",
    executive: "Executive Room",
    presidential: "Presidential Suite"
};


/* =========================================
   4. CURRENCY FORMAT
========================================= */

function formatPrice(amount) {

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(amount);

}


/* =========================================
   5. DATE HELPERS
========================================= */

function getTodayDate() {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(today.getMonth() + 1).padStart(2, "0");

    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;

}


function calculateNights(checkin, checkout) {

    if (!checkin || !checkout) {
        return 0;
    }

    const start = new Date(checkin + "T00:00:00");
    const end = new Date(checkout + "T00:00:00");

    const difference = end - start;

    return Math.ceil(
        difference / (1000 * 60 * 60 * 24)
    );

}


/* =========================================
   6. SET MINIMUM BOOKING DATES
========================================= */

const checkinInput = document.getElementById("checkin");
const checkoutInput = document.getElementById("checkout");

const todayDate = getTodayDate();

if (checkinInput) {

    checkinInput.min = todayDate;

}

if (checkoutInput) {

    checkoutInput.min = todayDate;

}

if (checkinInput && checkoutInput) {

    checkinInput.addEventListener("change", function () {

        checkoutInput.min = checkinInput.value;

        if (
            checkoutInput.value &&
            checkoutInput.value <= checkinInput.value
        ) {
            checkoutInput.value = "";
        }

        updateBookingSummary();

    });

}


/* =========================================
   7. BOOKING FORM ELEMENTS
========================================= */

const bookingForm = document.getElementById("hotelBookingForm");

const roomType = document.getElementById("roomType");

const guestCount = document.getElementById("guests");

const roomCount = document.getElementById("roomCount");


/* =========================================
   8. BOOKING SUMMARY ELEMENTS
========================================= */

function updateText(id, value) {

    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }

}


function updateBookingSummary() {

    if (!bookingForm) {
        return;
    }

    const selectedRoom = roomType?.value || "deluxe";

    const price = roomPrices[selectedRoom] || 3500;

    const selectedRoomName = roomNames[selectedRoom] || "Deluxe Room";

    const checkin = checkinInput?.value || "Not selected";

    const checkout = checkoutInput?.value || "Not selected";

    const guests = Number(guestCount?.value || 2);

    const rooms = Number(roomCount?.value || 1);

    const nights = calculateNights(
        checkinInput?.value,
        checkoutInput?.value
    );

    const total = price * rooms * nights;

    updateText("summaryRoom", selectedRoomName);

    updateText("summaryCheckin", checkin);

    updateText("summaryCheckout", checkout);

    updateText("summaryGuests", guests);

    updateText("summaryRooms", rooms);

    updateText("summaryPrice", formatPrice(price));

    updateText("summaryNights", nights);

    updateText("summaryTotal", formatPrice(total));

}


/* =========================================
   9. ROOM SELECTION FROM URL
========================================= */

if (bookingForm && roomType) {

    const urlParams = new URLSearchParams(window.location.search);

    const selectedRoom = urlParams.get("room");

    if (selectedRoom && roomPrices[selectedRoom]) {

        roomType.value = selectedRoom;

    }

}


/* =========================================
   10. BOOKING FORM LIVE UPDATE
========================================= */

if (bookingForm) {

    [
        roomType,
        guestCount,
        roomCount,
        checkinInput,
        checkoutInput
    ].forEach(function (element) {

        if (element) {

            element.addEventListener("change", updateBookingSummary);

        }

    });

    updateBookingSummary();

}


/* =========================================
   11. LOCAL STORAGE HELPERS
========================================= */

function getBookings() {

    try {

        return JSON.parse(
            localStorage.getItem("hafsaHotelBookings")
        ) || [];

    } catch (error) {

        console.error("Unable to read bookings:", error);

        return [];

    }

}


function saveBookings(bookings) {

    localStorage.setItem(
        "hafsaHotelBookings",
        JSON.stringify(bookings)
    );

}


/* =========================================
   12. BOOKING FORM SUBMISSION
========================================= */

if (bookingForm) {

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!bookingForm.reportValidity()) {
            return;
        }

        const firstName =
            document.getElementById("firstName")?.value.trim() || "";

        const email =
            document.getElementById("email")?.value.trim() || "";

        const phone =
            document.getElementById("phone")?.value.trim() || "";

        const country =
            document.getElementById("country")?.value || "";

        const requests =
            document.getElementById("requests")?.value.trim() || "";

        const selectedRoom = roomType?.value || "deluxe";

        const checkin = checkinInput?.value || "";

        const checkout = checkoutInput?.value || "";

        const guests = Number(guestCount?.value || 2);

        const rooms = Number(roomCount?.value || 1);

        const nights = calculateNights(checkin, checkout);

        if (!roomPrices[selectedRoom]) {

            alert("Please select a valid room.");

            return;

        }

        if (nights <= 0) {

            alert("Please select valid check-in and check-out dates.");

            return;

        }

        if (checkin < todayDate) {

            alert("Check-in date cannot be in the past.");

            return;

        }

        const price = roomPrices[selectedRoom];

        const total = price * rooms * nights;

        const booking = {

            id: "HFH" + Date.now(),

            guestName: firstName,

            email: email,

            phone: phone,

            country: country,

            room: selectedRoom,

            roomName: roomNames[selectedRoom],

            checkin: checkin,

            checkout: checkout,

            guests: guests,

            rooms: rooms,

            nights: nights,

            price: price,

            total: total,

            requests: requests,

            status: "Confirmed",

            bookingDate: new Date().toLocaleDateString("en-IN")

        };


        const bookings = getBookings();

        bookings.push(booking);

        saveBookings(bookings);

        alert(
            "Your demo booking has been saved successfully!\n\n" +
            "Booking ID: " + booking.id +
            "\nRoom: " + booking.roomName +
            "\nTotal: " + formatPrice(total)
        );

        window.location.href = "my-bookings.html";

    });

}


/* =========================================
   13. DISPLAY MY BOOKINGS
========================================= */

function displayBookings() {

    const container = document.getElementById("bookingsContainer");

    if (!container) {
        return;
    }

    const bookings = getBookings();

    if (bookings.length === 0) {

        container.innerHTML = `

            <div class="booking-empty">

                <div class="empty-icon">🏨</div>

                <h2>No Bookings Yet</h2>

                <p>You haven't made any reservations with us yet.</p>

                <a href="rooms.html">Explore Our Rooms</a>

            </div>

        `;

        return;

    }


    container.innerHTML = bookings.map(function (booking) {

        return `

            <div class="booking-card">

                <h3>${escapeHTML(booking.roomName)}</h3>

                <p>
                    <strong>Booking ID:</strong>
                    ${escapeHTML(booking.id)}
                </p>

                <p>
                    <strong>Guest Name:</strong>
                    ${escapeHTML(booking.guestName)}
                </p>

                <p>
                    <strong>Email:</strong>
                    ${escapeHTML(booking.email)}
                </p>

                <p>
                    <strong>Phone:</strong>
                    ${escapeHTML(booking.phone)}
                </p>

                <p>
                    <strong>Check-in:</strong>
                    ${escapeHTML(booking.checkin)}
                </p>

                <p>
                    <strong>Check-out:</strong>
                    ${escapeHTML(booking.checkout)}
                </p>

                <p>
                    <strong>Guests:</strong>
                    ${Number(booking.guests)}
                </p>

                <p>
                    <strong>Rooms:</strong>
                    ${Number(booking.rooms)}
                </p>

                <p>
                    <strong>Nights:</strong>
                    ${Number(booking.nights)}
                </p>

                <p>
                    <strong>Total Amount:</strong>
                    ${formatPrice(Number(booking.total))}
                </p>

                <p>
                    <strong>Status:</strong>
                    ${escapeHTML(booking.status)}
                </p>

                <button
                    type="button"
                    onclick="cancelBooking('${escapeHTML(booking.id)}')"
                >
                    Cancel Demo Booking
                </button>

            </div>

        `;

    }).join("");

}


/* =========================================
   14. CANCEL BOOKING
========================================= */

function cancelBooking(bookingId) {

    const confirmation = confirm(
        "Are you sure you want to cancel this demo booking?"
    );

    if (!confirmation) {
        return;
    }

    const updatedBookings = getBookings().filter(function (booking) {

        return booking.id !== bookingId;

    });

    saveBookings(updatedBookings);

    displayBookings();

    alert("Demo booking cancelled successfully.");

}


/* =========================================
   15. SAFE HTML DISPLAY
========================================= */

function escapeHTML(value) {

    return String(value ?? "").replace(
        /[&<>"']/g,
        function (character) {

            const characters = {

                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"

            };

            return characters[character];

        }
    );

}


/* =========================================
   16. CONTACT FORM
========================================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!contactForm.reportValidity()) {
            return;
        }

        alert(
            "Thank you for contacting Hafsa Farheen Grand Hotel!\n\n" +
            "Your demo message has been submitted."
        );

        contactForm.reset();

    });

}


/* =========================================
   17. GALLERY FILTER
========================================= */

const galleryButtons = document.querySelectorAll(".gallery-filter button");

const galleryItems = document.querySelectorAll(".gallery-item");

if (galleryButtons.length > 0 && galleryItems.length > 0) {

    galleryButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            galleryButtons.forEach(function (item) {

                item.classList.remove("active");

            });

            button.classList.add("active");

            const filter = button.dataset.filter;

            galleryItems.forEach(function (item) {

                const category = item.dataset.category;

                if (filter === "all" || filter === category) {

                    item.style.display = "";

                } else {

                    item.style.display = "none";

                }

            });

        });

    });

}


/* =========================================
   18. SMOOTH SCROLL
========================================= */

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");

        if (targetId === "#") {
            return;
        }

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


/* =========================================
   19. INITIALIZE MY BOOKINGS
========================================= */

displayBookings();


/* =========================================
   END OF JAVASCRIPT
========================================= */