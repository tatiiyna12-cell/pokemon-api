const container = document.getElementById("pokemon-container");
const searchInput = document.getElementById("search");
const loading = document.getElementById("loading");
const loadMoreBtn = document.getElementById("load-more");

let allPokemon = [];
let limit = 20;
let offset = 0;


// FETCH POKEMON LIST
async function fetchPokemonList() {

  loading.style.display = "block";

  try {

    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
    );

    const data = await response.json();

    loading.style.display = "none";

    for (const pokemon of data.results) {

      fetchPokemonDetails(pokemon.url);
    }

  } catch (error) {

    loading.innerText = "Failed to load Pokemon";

    console.error(
      "Error fetching pokemon list:",
      error
    );
  }
}


// FETCH POKEMON DETAILS
async function fetchPokemonDetails(url) {

  try {

    const response = await fetch(url);

    const data = await response.json();

    allPokemon.push(data);

    displayPokemon(data);

  } catch (error) {

    console.error(
      "Error fetching pokemon details:",
      error
    );
  }
}


// GET TYPE COLOR
function getTypeColor(type) {

  const colors = {

    fire: "#FDDFDF",
    grass: "#DEFDE0",
    electric: "#FCF7DE",
    water: "#DEF3FD",
    ground: "#f4e7da",
    rock: "#d5d5d4",
    fairy: "#fceaff",
    poison: "#98d7a5",
    bug: "#f8d5a3",
    dragon: "#97b3e6",
    psychic: "#eaeda1",
    flying: "#F5F5F5",
    fighting: "#E6E0D4",
    normal: "#F5F5F5"

  };

  return colors[type] || "#F5F5F5";
}


// DISPLAY POKEMON
function displayPokemon(pokemon) {

  const card = document.createElement("div");

  card.classList.add("card");

  const type = pokemon.types[0].type.name;

  card.style.background =
    getTypeColor(type);

  card.innerHTML = `
    <h2>${pokemon.name}</h2>

    <img
      src="${pokemon.sprites.front_default}"
      alt="${pokemon.name}"
    />

    <p>
      <strong>ID:</strong>
      ${pokemon.id}
    </p>

    <p>
      <strong>Type:</strong>
      ${type}
    </p>

    <p>
      <strong>Height:</strong>
      ${pokemon.height}
    </p>

    <p>
      <strong>Weight:</strong>
      ${pokemon.weight}
    </p>
  `;

  // CARD CLICK EVENT
  card.addEventListener(
    "click",
    function () {

      alert(
`Name: ${pokemon.name}

Type: ${type}

Base Experience:
${pokemon.base_experience}

Abilities:
${pokemon.abilities
  .map(a => a.ability.name)
  .join(", ")}`
      );
    }
  );

  container.appendChild(card);
}


// SEARCH FUNCTION
searchInput.addEventListener(
  "input",
  function () {

    const value =
      searchInput.value.toLowerCase();

    container.innerHTML = "";

    const filteredPokemon =
      allPokemon.filter(function (pokemon) {

        return pokemon.name
          .toLowerCase()
          .includes(value);
      });

    filteredPokemon.forEach(
      function (pokemon) {

        displayPokemon(pokemon);
      }
    );
  }
);


// LOAD MORE BUTTON
loadMoreBtn.addEventListener(
  "click",
  function () {

    offset += 20;

    fetchPokemonList();
  }
);


// START APP
fetchPokemonList();