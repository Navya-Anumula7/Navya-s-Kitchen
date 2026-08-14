const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("Name").value;
        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;

        const tableSize =
            document.querySelector('input[name="size"]:checked').value;

        const bookingMessage =
            document.getElementById("bookingMessage");

        bookingMessage.innerHTML = `
            <h2>🎉 Table Booked Successfully!</h2>
            <p>Thank you, ${name}!</p>
            <p>
                Your ${tableSize} table has been requested
                for ${date} at ${time}.
            </p>
        `;

        bookingForm.reset();
    });

}