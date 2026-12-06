
const hotels = [
    {
        id: 1,
        name: "The Riverstone Retreat",
        city: "Vijayawada",
        price: 2800,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
        description: "Beautiful hotel with comfortable rooms and river views."
    },
    {
        id: 2,
        name: "Green Park Grand",
        city: "Hyderabad",
        price: 4200,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
        description: "Luxury hotel with swimming pool and modern facilities."
    },
    {
        id: 3,
        name: "Palm Breeze Resort",
        city: "Goa",
        price: 6800,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
        description: "Relaxing resort close to beautiful beaches."
    },
    {
        id: 4,
        name: "Urban Nest Suites",
        city: "Bengaluru",
        price: 3500,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
        description: "Modern suites for business and family travellers."
    },
    {
        id: 5,
        name: "Coastal Pearl Hotel",
        city: "Visakhapatnam",
        price: 3900,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800",
        description: "Enjoy a peaceful coastal stay with sea views."
    },
    {
        id: 6,
        name: "Heritage Courtyard",
        city: "Chennai",
        price: 5200,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800",
        description: "Elegant rooms with excellent hospitality."
    },
    {
        id: 7,
        name: "Skyline Comfort Inn",
        city: "Hyderabad",
        price: 2600,
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800",
        description: "Affordable hotel with comfortable facilities."
    },
    {
        id: 8,
        name: "Azure Bay Luxury",
        city: "Goa",
        price: 8900,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800",
        description: "Premium beachside resort with luxury rooms."
    },
    {
        id: 9,
        name: "Cedar House",
        city: "Bengaluru",
        price: 4700,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800",
        description: "Beautifully designed hotel with modern interiors."
    },
    {
        id: 10,
        name: "Bayview Residency",
        city: "Visakhapatnam",
        price: 3100,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=800",
        description: "Comfortable rooms near popular city attractions."
    },
    {
        id: 11,
        name: "Lotus Grand Stay",
        city: "Vijayawada",
        price: 2200,
        rating: 4.1,
        image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800",
        description: "Budget-friendly hotel for a relaxing stay."
    },
    {
        id: 12,
        name: "Marina Crown Hotel",
        city: "Chennai",
        price: 7600,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1606402179428-a57976d71fa4?w=800",
        description: "Premium hotel with excellent dining and service."
    }
];

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
let favoritesOnly = false;

function displayHotels() {
    let list = [...hotels];

    const city = document.getElementById("location").value;
    const price = document.getElementById("priceFilter").value;
    const rating = Number(document.getElementById("ratingFilter").value);
    const sort = document.getElementById("sortFilter").value;

    if (city) {
        list = list.filter(h => h.city === city);
    }

    if (price !== "all") {
        list = list.filter(h => h.price < Number(price));
    }

    if (rating > 0) {
        list = list.filter(h => h.rating >= rating);
    }

    if (favoritesOnly) {
        list = list.filter(h => favorites.includes(h.id));
    }

    if (sort === "low") {
        list.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        list.sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
        list.sort((a, b) => b.rating - a.rating);
    }

    const container = document.getElementById("hotelContainer");

    container.innerHTML = list.map(h => `
        <div class="hotel-card">
            <img src="${h.image}" alt="${h.name}">

            <div class="hotel-info">
                <h3>${h.name}</h3>

                <p>📍 ${h.city}, India</p>

                <p>⭐ ${h.rating} / 5</p>

                <p>${h.description}</p>

                <p class="price">
                    ₹${h.price.toLocaleString("en-IN")} / night
                </p>

                <div class="card-buttons">
                    <button class="details-btn"
                        onclick="showDetails(${h.id})">
                        Details
                    </button>

                    <button class="book-btn"
                        onclick="bookHotel(${h.id})">
                        Book Now
                    </button>

                    <button class="fav-btn"
                        onclick="toggleFavorite(${h.id})">
                        ${favorites.includes(h.id) ? "♥" : "♡"}
                    </button>
                </div>
            </div>
        </div>
    `).join("");

    document.getElementById("noHotels").textContent =
        list.length ? "" : "No hotels found. Try another search.";
}

function searchHotels() {
    displayHotels();
    document.getElementById("hotels").scrollIntoView({
        behavior: "smooth"
    });
}

function showDetails(id) {
    const h = hotels.find(x => x.id === id);

    document.getElementById("modalData").innerHTML = `
        <h2>${h.name}</h2>

        <img src="${h.image}" alt="${h.name}">

        <p>📍 ${h.city}, India</p>
        <p>⭐ Rating: ${h.rating} / 5</p>
        <p>${h.description}</p>
        <p>Facilities: Free Wi-Fi, Restaurant, Parking, AC</p>
        <h3>₹${h.price.toLocaleString("en-IN")} / night</h3>

        <button class="primary"
            onclick="bookHotel(${h.id})">
            Book This Hotel
        </button>
    `;

    openModal();
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(x => x !== id);
    } else {
        favorites.push(id);
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));
    displayHotels();
}

function showFavorites() {
    favoritesOnly = !favoritesOnly;

    document.querySelector(".dark-btn").textContent =
        favoritesOnly ? "♥ Show All" : "♡ Favorites";

    displayHotels();
}

function bookHotel(id) {
    const h = hotels.find(x => x.id === id);

    const checkin = document.getElementById("checkin").value;
    const checkout = document.getElementById("checkout").value;

    document.getElementById("modalData").innerHTML = `
        <h2>Book ${h.name}</h2>

        <p>📍 ${h.city}</p>
        <p>₹${h.price.toLocaleString("en-IN")} per night</p>

        <form id="bookingForm">
            <label>Full Name</label>
            <input type="text" id="guestName"
                placeholder="Enter your name" required>

            <label>Email</label>
            <input type="email" id="guestEmail"
                placeholder="Enter email" required>

            <label>Phone Number</label>
            <input type="tel" id="guestPhone"
                pattern="[0-9+() -]{8,16}"
                placeholder="Enter phone number" required>

            <label>Check-in</label>
            <input type="date" id="bookIn"
                value="${checkin}" required>

            <label>Check-out</label>
            <input type="date" id="bookOut"
                value="${checkout}" required>

            <label>Guests</label>
            <select id="bookGuests">
                ${[1,2,3,4,5,6].map(n =>
                    `<option value="${n}">${n}</option>`
                ).join("")}
            </select>

            <h3 id="totalPrice">Total: ₹${h.price}</h3>

            <button type="submit" class="primary">
                Confirm Booking
            </button>
        </form>

        <p>Demo booking only. No payment required.</p>
    `;

    const inDate = document.getElementById("bookIn");
    const outDate = document.getElementById("bookOut");
    const total = document.getElementById("totalPrice");

    inDate.min = new Date().toISOString().split("T")[0];

    function calculateTotal() {
        const start = new Date(inDate.value + "T00:00:00");
        const end = new Date(outDate.value + "T00:00:00");

        const nights = Math.round((end - start) / 86400000);

        total.textContent = nights > 0
            ? `Total: ₹${(h.price * nights).toLocaleString("en-IN")} (${nights} nights)`
            : "Select a valid check-out date";
    }

    inDate.addEventListener("change", () => {
        const minDate = new Date(inDate.value + "T00:00:00");
        minDate.setDate(minDate.getDate() + 1);
        outDate.min = minDate.toISOString().split("T")[0];
        if (outDate.value <= inDate.value) {
            outDate.value = outDate.min;
        }
        calculateTotal();
    });

    outDate.addEventListener("change", calculateTotal);
    calculateTotal();

    document.getElementById("bookingForm").addEventListener("submit", function(e) {
        e.preventDefault();

        const start = new Date(inDate.value + "T00:00:00");
        const end = new Date(outDate.value + "T00:00:00");
        const nights = Math.round((end - start) / 86400000);

        if (nights <= 0) {
            alert("Check-out date must be after check-in date.");
            return;
        }

        const booking = {
            id: "SE" + Date.now(),
            hotel: h.name,
            city: h.city,
            name: document.getElementById("guestName").value,
            email: document.getElementById("guestEmail").value,
            phone: document.getElementById("guestPhone").value,
            checkin: inDate.value,
            checkout: outDate.value,
            guests: document.getElementById("bookGuests").value,
            total: h.price * nights
        };

        bookings.push(booking);
        localStorage.setItem("bookings", JSON.stringify(bookings));

        document.getElementById("modalData").innerHTML = `
            <h2>✓ Booking Confirmed!</h2>
            <p>Your sample booking was successful.</p>
            <p>Booking ID: ${booking.id}</p>
            <p>Hotel: ${booking.hotel}</p>
            <p>Guest: ${booking.name}</p>
            <p>Check-in: ${booking.checkin}</p>
            <p>Check-out: ${booking.checkout}</p>
            <h3>Total: ₹${booking.total.toLocaleString("en-IN")}</h3>
            <button class="primary" onclick="showBookings()">
                View My Bookings
            </button>
        `;
    });

    openModal();
}

function showBookings() {
    let content = "<h2>My Bookings</h2>";

    if (bookings.length === 0) {
        content += "<p>No bookings available.</p>";
    }

    bookings.forEach((b, index) => {
        content += `
            <div style="padding:15px 0;border-bottom:1px solid #ddd">
                <h3>${b.hotel}</h3>
                <p>📍 ${b.city}</p>
                <p>Guest: ${b.name}</p>
                <p>Booking ID: ${b.id}</p>
                <p>${b.checkin} to ${b.checkout}</p>
                <p>Total: ₹${b.total.toLocaleString("en-IN")}</p>

                <button class="primary"
                    onclick="cancelBooking(${index})">
                    Cancel Booking
                </button>
            </div>
        `;
    });

    document.getElementById("modalData").innerHTML = content;
    openModal();
}

function cancelBooking(index) {
    if (confirm("Are you sure you want to cancel?")) {
        bookings.splice(index, 1);
        localStorage.setItem("bookings", JSON.stringify(bookings));
        showBookings();
    }
}

function openModal() {
    document.getElementById("modal").style.display = "flex";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

function toggleTheme() {
    document.body.classList.toggle("dark");
}

document.getElementById("modal").addEventListener("click", function(e) {
    if (e.target === this) closeModal();
});

displayHotels();
