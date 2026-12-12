async function loadDashboard() {
    try {
        const response = await fetch("/api/admin/dashboard");

        if (response.status === 401 || response.redirected) {
            window.location.href = "/admin/login.html";
            return;
        }

        if (!response.ok) {
            throw new Error("Unable to load dashboard information.");
        }

        const data = await response.json();

        document.getElementById("total-enquiries").textContent =
            data.totals.enquiries;

        document.getElementById("total-bookings").textContent =
            data.totals.bookings;

        document.getElementById("total-projects").textContent =
            data.totals.projects;

        const enquiriesList = document.getElementById("enquiries-list");

        enquiriesList.innerHTML = "";

        if (data.enquiries.length === 0) {
            enquiriesList.innerHTML =
                "<tr><td colspan='4'>No quote requests yet.</td></tr>";
        } else {
            data.enquiries.forEach(item => {
                const row = document.createElement("tr");

                [item.full_name, item.phone, item.service, item.status]
                    .forEach(value => {
                        const cell = document.createElement("td");
                        cell.textContent = value || "-";
                        row.appendChild(cell);
                    });

                enquiriesList.appendChild(row);
            });
        }

        const bookingsList = document.getElementById("bookings-list");

        bookingsList.innerHTML = "";

        if (data.bookings.length === 0) {
            bookingsList.innerHTML =
                "<tr><td colspan='4'>No site visits yet.</td></tr>";
        } else {
            data.bookings.forEach(item => {
                const row = document.createElement("tr");

                [
                    item.full_name,
                    item.phone,
                    item.preferred_day,
                    item.status
                ].forEach(value => {
                    const cell = document.createElement("td");
                    cell.textContent = value || "-";
                    row.appendChild(cell);
                });

                bookingsList.appendChild(row);
            });
        }

    } catch (error) {
        console.error(error);
        alert("Could not load dashboard. Please refresh the page.");
    }
}

loadDashboard();