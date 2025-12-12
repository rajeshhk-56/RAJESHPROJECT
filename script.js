function validateLogin(e) {
    e.preventDefault();
    // Password check (email is handled by HTML)
    if (document.getElementById('password').value.length < 6) {
        alert("Password must be 6+ chars");
    } else {
        alert("Login Successful!");
        window.location.href = "dashboard.html";
    }
}

function validateSignup(e) {
    e.preventDefault();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    if (password.length < 6) {
        alert("Password must be 6+ chars");
    } else if (password !== confirmPassword) {
        alert("Passwords do not match");
    } else {
        alert("Sign Up Successful!");
        window.location.href = "login.html";
    }
}

function validateBooking(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const date = document.getElementById('date').value;

    if (name && date) {
        // Save to local storage for dashboard
        const type = document.getElementById('type').value;
        const guests = document.getElementById('guests').value;
        const newBooking = {
            name: name,
            date: date,
            type: type,
            guests: guests ? guests + ' Guests' : 'TBD',
            status: 'Inquiry Sent',
            timestamp: new Date().toISOString()
        };

        // Get existing bookings or initialize empty array
        let bookings = JSON.parse(localStorage.getItem('allBookings')) || [];
        bookings.unshift(newBooking); // Add to beginning of array
        localStorage.setItem('allBookings', JSON.stringify(bookings));

        // Also update stats if we had them dynamically
        // localStorage.setItem('lastBooking', JSON.stringify(newBooking)); // Keep legacy if needed, but array is better

        alert("Booking Inquiry Sent! We will contact you shortly.");
        window.location.href = "success.html";
    } else {
        alert("Please fill in all required fields.");
    }
}
