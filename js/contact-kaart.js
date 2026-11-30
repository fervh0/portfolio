const kaart = L.map("contact-kaart").setView([51.2194, 4.4025], 10);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 14,
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(kaart);

L.marker([51.2194, 4.4025]).addTo(kaart).openPopup();
