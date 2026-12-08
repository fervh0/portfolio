fetch("https://uselessfacts.jsph.pl/api/v2/facts/random")
  .then((response) => {
    if (response.ok) {
      return response.json();
    } else {
      return Promise.reject(response.status);
    }
  })
  .then((data) => {
    document.getElementById("api").textContent = data.text;
  })
  .catch((fout) => {
    document.getElementById("api").textContent =
      "Ik heb hier voor 1 keer niks op te zeggen..";
    console.error("Fout bij het ophalen van de 404 API: " + fout);
  });
