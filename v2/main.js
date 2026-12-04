function funktio() {
  const nimi = [];

  for (let i = 0; i < 10; i++) {
    const name = prompt("Anna kaverin nimi:");

    if (name === null) {
      break;
    }

    const lista = name.trim();
    if (lista !== "") {
      nimi.push(lista);
    }
  }

  const demo = document.getElementById("demo");
  demo.innerHTML = "";

  nimi.forEach((kaveri, index) => {
    demo.innerHTML += `${index + 1}. ${kaveri}<br>`;
  });
}