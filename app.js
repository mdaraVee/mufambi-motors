const MODES = {
  rent: { label: "Rent to buy", ask: "I want to rent to buy" },
  hire: { label: "Hire", ask: "I want to hire" },
  buy:  { label: "Buy", ask: "I want to buy" },
};
let mode = "rent";

function render() {
  document.getElementById("cars").innerHTML = CARS.map((car, i) => `
    <article class="car">
      <img id="main-${i}" src="images/${car.photos[0]}.jpg" alt="${car.colour} ${car.name}" loading="lazy">
      ${car.photos.length > 1 ? `<div class="thumbs">${car.photos.map((p) =>
        `<button type="button" data-car="${i}" data-photo="${p}" aria-label="Show another photo of ${car.name}"><img src="images/${p}.jpg" alt=""></button>`).join("")}</div>` : ""}
      <div class="info">
        <h3>${car.name}</h3>
        <p>${car.colour}</p>
        <p class="price">${car[mode] || "Ask for price"}</p>
        <a class="btn" data-wa="${MODES[mode].ask}: ${car.colour} ${car.name}">${MODES[mode].label}: enquire</a>
      </div>
    </article>`).join("");
}

function wire() {
  if (!ready) return;
  document.querySelectorAll("[data-wa]").forEach((a) => {
    a.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(a.dataset.wa)}`;
  });
}

document.addEventListener("click", (e) => {
  const tab = e.target.closest("[data-mode]");
  if (tab) {
    mode = tab.dataset.mode;
    document.querySelectorAll("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", b === tab));
    render();
    wire();
  }
  const thumb = e.target.closest("[data-photo]");
  if (thumb) document.getElementById(`main-${thumb.dataset.car}`).src = `images/${thumb.dataset.photo}.jpg`;
});

const ready = /^27\d{9}$/.test(WHATSAPP_NUMBER);
render();
wire();
if (!ready) {
  const bar = document.getElementById("setup");
  bar.hidden = false;
  bar.textContent = "Enquiries are off: add your WhatsApp number in config.js.";
  throw new Error("WHATSAPP_NUMBER in config.js must be 27 followed by 9 digits");
}
