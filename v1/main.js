function Aloita() {
  const kaverit = [];

  while (kaverit.length < 10) {
    const nimi = prompt("Anna kaverin nimi:");

    if (nimi === null) {
      break;
    }

    if (nimi !== "") {
      kaverit.push(nimi);
    }
  }

  const lista = document.getElementById("kaverilista");
  lista.replaceChildren();

  kaverit.forEach((kaveri) => {
    const kohta = document.createElement("li");
    kohta.textContent = kaveri;
    lista.appendChild(kohta);
  });
}