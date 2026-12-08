const html = document.documentElement;
const knop = document.getElementById("modus-knop");

function zetModus(donker) {
  html.classList.toggle("dark", donker);
  if (knop) {
    const maan = document.getElementById("maan");
    const zon = document.getElementById("zon");

    if (donker) {
      maan.classList.remove("hidden");
      zon.classList.add("hidden");
    } else {
      maan.classList.add("hidden");
      zon.classList.remove("hidden");
    }
  }
}

// begin met de bewaarde keuze, of met de keuze van het toestel
const bewaard = localStorage.getItem("modus");
const toestelIsDonker = window.matchMedia(
  "(prefers-color-scheme: dark)",
).matches;
zetModus(bewaard ? bewaard === "donker" : toestelIsDonker);

// wissel en bewaar de keuze als de bezoeker op de knop klikt
if (knop) {
  knop.addEventListener("click", () => {
    const donker = !html.classList.contains("dark");
    zetModus(donker);
    localStorage.setItem("modus", donker ? "donker" : "licht");
  });
}
