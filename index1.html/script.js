document.getElementById("bookingForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const trip = document.getElementById("trip").value;
  const date = document.getElementById("date").value;

  document.getElementById("confirmation").textContent =
    `Thank you, ${name}! Your booking for "${trip}" on ${date} has been confirmed.`;
});
document.getElementById("bookingForm").addEventListener("submit", async function(event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const trip = document.getElementById("trip").value;
  const date = document.getElementById("date").value;

  const response = await fetch("http://localhost:5000/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, trip, date })
  });

  const result = await response.json();
  document.getElementById("confirmation").textContent =
    result.message ? `Thank you, ${name}! Your booking for "${trip}" on ${date} has been confirmed.` 
                   : `Error: ${result.error}`;
});
