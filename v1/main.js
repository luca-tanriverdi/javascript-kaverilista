function Aloita() {
  const kaverilista = [];

  while (kaverilista.length < 10) {
    const nimi = prompt("Anna kaverin nimi:");

    if (nimi === null) {
      break;
    }

    if (nimi !== "") {
      kaverilista.push(nimi);
    }
  }

  const lista = document.getElementById("kaverilista");
  lista.replaceChildren();

  kaverilista.forEach((kaveri) => {
    const kohta = document.createElement("li");
    kohta.textContent = kaveri;
    lista.appendChild(kohta);
  });
}

const kaverilistaV2 = [];
const nimiInput = document.getElementById("nimiInput");
const kaverilista2 = document.getElementById("kaverilista2");

function paivitaKaverilista2() {
  kaverilista2.replaceChildren();

  kaverilistaV2.forEach((kaveri) => {
    const kohta = document.createElement("li");
    kohta.textContent = kaveri;
    kaverilista2.appendChild(kohta);
  });
}

document.getElementById("lisää-nimi").addEventListener("click", () => {
  if (nimiInput.value === "") {
    return;
  }

  kaverilistaV2.push(nimiInput.value);
  paivitaKaverilista2();
});

document.getElementById("poista-nimi").addEventListener("click", () => {
  const poistettavaNimi = kaverilistaV2.indexOf(nimiInput.value);

  if (poistettavaNimi === -1) {
    return;
  }

  kaverilistaV2.splice(poistettavaNimi, 1);
  paivitaKaverilista2();
});

document.getElementById("järjestä-nimi").addEventListener("click", () => {
  kaverilistaV2.sort((a, b) => a.localeCompare(b, "fi"));
  paivitaKaverilista2();
});

document.querySelectorAll("button").forEach((painike) => {
  painike.addEventListener("click", () => {
    nimiInput.value = "";
  });
});