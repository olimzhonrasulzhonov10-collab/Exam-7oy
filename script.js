const form = document.getElementById("form");
const name = document.getElementById("name");
const image = document.getElementById("image");
const type = document.getElementById("type");
const distance = document.getElementById("distance");
const temperature = document.getElementById("temperature");
const diameter = document.getElementById("diameter");
const mainWrapper = document.getElementById("cards");
const API = "https://6b1940ea024dcaf4a4c203ca.mockapi.io/planet-explorer";

form.addEventListener("submit", async function (e) {
  e.preventDefault();
  const newPlanet = {
    name: name.value,
    image: image.value,
    type: type.value,
    distance: distance.value,
    temperature: temperature.value,
    diameter: diameter.value,
  };
  try {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPlanet),
    });
    form.reset();
    getPlanet();
  } catch (error) {
    console.log(error);
  }
});

async function getPlanet() {
  try {
    const response = await fetch(API);
    const planet = await response.json();
    const cardsHtml = planet
      .map(
        (planet1) => `
        <div class="cards">
          <img src="${planet1.image}" alt="">
          <h2>${planet1.name}</h2>
          <h2>${planet1.type}</h2>
          <h2>${planet1.distance}</h2>
          <h2>${planet1.temperature}</h2>
          <h2>${planet1.diameter}</h2>
          <button class="edit" onclick="updatePlanet('${planet1.id}', '${planet1.image}', '${planet1.name}', '${planet1.type}', '${planet1.distance}', '${planet1.temperature}', '${planet1.diameter}')">Edit</button>
          <button class="delete" onclick="deletePlanet('${planet1.id}')">Delete</button>
        </div>`
      ).join("");
    mainWrapper.innerHTML = cardsHtml;
  } catch (error) {
    console.log(error);
  }
}

async function updatePlanet(id,currentImage,currentName,currentType,currentDistance,currentTemparature,currentDiameter) {
  const newImage = prompt("URLni kiriting", currentImage);
  const newName = prompt("YangiNameni kiriting", currentName);
  const newType = prompt("YangiTypeni kiriting", currentType);
  const newDistance = prompt("YangiDistanceni kiriting", currentDistance);
  const newTemperature = prompt("YangiTemperatureni kiriting", currentTemparature);
  const newDiameter = prompt("YangiDiameterni kiriting", currentDiameter);

  if (
    !newImage ||!newName ||!newType ||!newDistance ||!newTemperature ||!newDiameter) return;

  const updatePlanet1 = {
    image: newImage,
    name: newName,
    type: newType,
    distance: newDistance,
    temperature: newTemperature,
    diameter: newDiameter,
  };

  try {
    await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatePlanet1),
    });
    getPlanet();
  } catch (error) {
    console.log(error);
  }
}

async function deletePlanet(id) {
  try {
    await fetch(`${API}/${id}`, {
      method: "DELETE",
    });
    getPlanet();
  } catch (error) {
    console.log(error);
  }
}

getPlanet(); 
