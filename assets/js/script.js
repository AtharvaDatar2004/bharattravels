// Ensure jsPDF is available
const jsPDF = window.jspdf.jsPDF;

const form = document.getElementById("bookingForm");
const confirmBox = document.getElementById("confirmBox");
const passengerInput = document.getElementById("passengers");
const extraBox = document.getElementById("extraPassengers");

let bookingData = {};

passengerInput.addEventListener("input", () => {
  extraBox.style.display = passengerInput.value > 1 ? "block" : "none";
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  bookingData = {
    id: "BT" + Math.floor(100000 + Math.random() * 900000),
    name: document.getElementById("name").value,
    mobile: document.getElementById("mobile").value,
    email: document.getElementById("email").value,
    age: document.getElementById("age").value,
    gender: document.querySelector("input[name='gender']:checked").value,
    from: document.getElementById("fromPlace").value.trim(),
    to: document.getElementById("toPlace").value.trim(),
    passengers: document.getElementById("passengers").value,
    extra: document.getElementById("extraNames").value || "N/A",
    payment: document.querySelector("input[name='payment']:checked").value
  };

  form.style.display = "none";
  confirmBox.style.display = "block";
});

// ✅ MAKE FUNCTION GLOBAL
window.downloadTicket = function () {
  const pdf = new jsPDF();

  pdf.setFontSize(18);
  pdf.text("Bharat Travels - Tour Ticket", 20, 20);

  pdf.setFontSize(12);
  pdf.text(`Booking ID: ${bookingData.id}`, 20, 40);
  pdf.text(`Name: ${bookingData.name}`, 20, 50);
  pdf.text(`Age / Gender: ${bookingData.age} / ${bookingData.gender}`, 20, 60);
  pdf.text(`Mobile: ${bookingData.mobile}`, 20, 70);
  pdf.text(`Email: ${bookingData.email}`, 20, 80);
  pdf.text(`From        : ${booking.from}`, 14, 138);
  pdf.text(`To          : ${booking.to}`, 14, 146);
  pdf.text(`Passengers: ${bookingData.passengers}`, 20, 100);
  pdf.text(`Additional Passengers: ${bookingData.extra}`, 20, 110);
  pdf.text(`Payment Mode: ${bookingData.payment}`, 20, 120);

  pdf.text("Status: CONFIRMED", 20, 140);
  pdf.text("Thank you for booking with Bharat Travels.", 20, 155);

  pdf.save(`Bharat_Travels_Ticket_${bookingData.id}.pdf`);
};
