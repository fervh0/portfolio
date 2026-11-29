const melding = document.getElementById("melding");
const lijst = document.getElementById("projecten");
const sjabloon = document.getElementById("project-template");
fetch("json/projecten.json")
  .then((response) => {
    if (response.ok) {
      return response.json();
    } else {
      return Promise.reject(response.status);
    }
  })
  .then((data) => {
    melding.textContent = "";
    for (const project of data.projecten) {
      const entry = sjabloon.content.cloneNode(true);
      entry.querySelector('[data-veld="titel"]').textContent = project.titel;
      entry.querySelector('[data-veld="samenvatting"]').textContent =
        project.samenvatting;
      entry.querySelector('[data-veld="afbeelding"]').src = project.afbeelding;
      entry.querySelector('[data-veld="afbeelding"]').alt = project.alt;
      entry.querySelector('[data-veld="link"]').href = project.link;
      lijst.append(entry);
    }
    document.getElementById("project-teller").textContent =
      data.projecten.length;
  })
  .catch((fout) => {
    melding.textContent =
      "De projecten konden niet worden geladen. Probeer het later opnieuw.";
    console.error("Fout bij het ophalen van de projecten: " + fout);
  });
