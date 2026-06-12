const SPRITE_BASE =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork";

const pokemon = [
  { id: 1,  name: "BULBASAUR",  types: ["Planta", "Veneno"] },  { id: 4,  name: "Charmander", types: ["Fuego"] },
  { id: 7,  name: "SQUIRTLE ",   types: ["Agua"] },
  { id: 25, name: "PIKACHU",    types: ["Eléctrico"] },
  { id: 39, name: "JIGGLYPUFF", types: ["Normal", "Hada"] },
  { id: 52, name: "MEOWTH",     types: ["Normal"] },
  { id: 94, name: "GENGAR",     types: ["Fantasma", "Veneno"] },
  { id: 130, name: "GYARADOS",  types: ["Agua", "Volador"] },
  { id: 143, name: "SNORLAX",   types: ["Normal"] },
  { id: 150, name: "MEWTWO",    types: ["Psíquico"] },
];

function createPokemonImage(poke) {
  const img = document.createElement("img");
  img.className = "pokemon-image";
  img.src = `${SPRITE_BASE}/${poke.id}.png`;
  img.alt = poke.name;
  img.loading = "lazy";
  img.width = 72;
  img.height = 72;
  return img;
}

function createTypeBadge(type) {
  const badge = document.createElement("span");
  badge.className = `type-badge type-${type.toLowerCase()}`;
  badge.textContent = type;
  return badge;
}

function renderPokemonList() {
  const list = document.getElementById("pokemon-list");

  pokemon.forEach((poke) => {
    const card = document.createElement("li");
    card.className = "pokemon-card";

    const info = document.createElement("div");
    info.className = "pokemon-info";

    info.appendChild(createPokemonImage(poke));

    const number = document.createElement("span");
    number.className = "pokemon-number";
    number.textContent = `#${String(poke.id).padStart(3, "0")}`;

    const name = document.createElement("span");
    name.className = "pokemon-name";
    name.textContent = poke.name;

    info.append(number, name);

    const typesContainer = document.createElement("div");
    typesContainer.className = "pokemon-types";
    poke.types.forEach((type) => typesContainer.appendChild(createTypeBadge(type)));

    card.append(info, typesContainer);
    list.appendChild(card);
  });
}

renderPokemonList();
