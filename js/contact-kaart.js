const kaart = L.map("contact-kaart").setView([51.201151, 4.452415], 10);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 14,
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(kaart);

const logo = L.icon({
  iconUrl: "assets/images/icon.svg",
  iconSize: [32, 32],
  iconAnchor: [24, 24],
});

L.marker([51.201151, 4.452415], {
  icon: logo,
  alt: "FVH favicon",
  title: "Ferre Van Hees",
})
  .addTo(kaart)
  .openPopup();
