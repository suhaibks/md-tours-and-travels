const booking = document.querySelector("#booking");
const tripForm = document.querySelector("#trip-form");
const menu = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-navigation");

function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menu.querySelector("use").setAttribute("href", open ? "#close" : "#menu");
  navigation.classList.toggle("is-open", open);
}

menu.addEventListener("click", () => {
  toggleMenu(menu.getAttribute("aria-expanded") === "false");
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) toggleMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    toggleMenu(false);
    menu.focus();
  }
});

document.querySelectorAll("[data-book]").forEach((button) => {
  button.addEventListener("click", () => {
    const { destination, vehicle } = button.dataset;
    const today = new Date();
    const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60_000);
    tripForm.elements.date.min = localToday.toISOString().slice(0, 10);
    if (destination) {
      tripForm.elements.destination.value = destination;
      tripForm.elements.destination.setCustomValidity("");
      tripForm.elements.trip.value = "Outstation";
    }
    if (vehicle) tripForm.elements.vehicle.value = vehicle;
    booking.showModal();
  });
});

document.querySelector("[data-close]").addEventListener("click", () => booking.close());

booking.addEventListener("click", (event) => {
  if (event.target === booking) booking.close();
});

for (const field of [tripForm.elements.pickup, tripForm.elements.destination]) {
  field.addEventListener("input", () => {
    field.setCustomValidity(field.value && !field.value.trim() ? "Enter a location." : "");
  });
}

tripForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const details = new FormData(tripForm);
  const date = new Date(`${details.get("date")}T00:00:00`);
  const formattedDate = new Intl.DateTimeFormat("en-IN", { dateStyle: "long" }).format(date);
  const message = [
    "Hello MD Tours & Travels! I'd like to enquire about a ride.",
    "",
    `Pickup: ${details.get("pickup").trim()}`,
    `Destination: ${details.get("destination").trim()}`,
    `Travel date: ${formattedDate}`,
    `Passengers: ${details.get("passengers")}`,
    `Trip type: ${details.get("trip")}`,
    `Vehicle preference: ${details.get("vehicle") || "Any suitable vehicle"}`,
    "",
    "Could you please share availability and a quote?"
  ].join("\n");

  const whatsapp = new URL("https://wa.me/916361235500");
  whatsapp.searchParams.set("text", message);
  window.open(whatsapp, "_blank", "noopener,noreferrer");
});
