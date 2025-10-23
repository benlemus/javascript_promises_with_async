// -------------------
// NUMBERS API
// -------------------

// NUMBERSAPI.COM IS NOT WORKING AT THIS TIME

// problem 1

// let numbersBaseURL = "http://numbersapi.com/";
// const favNumber = 5;

// -------------------
// DECK OF CARDS API
// -------------------

const CardBaseURL = "https://deckofcardsapi.com/api/deck";

// problem 1
async function getOneCard() {
  try {
    const shuffledDeck = await axios.get(
      `${CardBaseURL}/new/shuffle/?deck_count=1`
    );
    const deckId = shuffledDeck.data.deck_id;

    const cardRes = await axios.get(`${CardBaseURL}/${deckId}/draw/?count=1`);
    const card = cardRes.data.cards[0];

    console.log(`${card.value.toLowerCase()} of ${card.suit.toLowerCase()}`);
  } catch (e) {
    console.log(`error getting one card: ${e.message}`);
  }
}

// problem 2
async function getTwoCards() {
  try {
    const shuffledDeck = await axios.get(
      `${CardBaseURL}/new/shuffle/?deck_count=1`
    );
    const deckId = shuffledDeck.data.deck_id;

    const card1Res = await axios.get(`${CardBaseURL}/${deckId}/draw/?count=1`);
    const card1 = card1Res.data.cards[0];

    const card2Res = await axios.get(`${CardBaseURL}/${deckId}/draw/?count=1`);
    const card2 = card2Res.data.cards[0];

    console.log(
      `First Card: ${card1.value.toLowerCase()} of ${card1.suit.toLowerCase()}`
    );
    console.log(
      `Second Card: ${card2.value.toLowerCase()} of ${card2.suit.toLowerCase()}`
    );
  } catch (e) {
    console.error(`Error getting two cards: ${e.message}`);
  }
}

// problem 3
async function getFullDeck() {
  try {
    const shuffledDeck = await axios.get(
      `${CardBaseURL}/new/shuffle/?deck_count=1`
    );
    const deckId = shuffledDeck.data.deck_id;

    const cardContainer = document.getElementById("card-container");
    const newCardBtn = document.getElementById("new-card-btn");
    const newDeckBtn = document.getElementById("new-deck-btn");

    try {
      newCardBtn.addEventListener("click", async () => {
        const drawCard = await axios.get(
          `${CardBaseURL}/${deckId}/draw/?count=1`
        );
        const card = drawCard.data.cards[0];

        const newCard = document.createElement("img");
        newCard.src = card.image;

        const randRot = Math.random() * 90 - 45;
        newCard.style.transform = `rotate(${randRot}deg)`;

        cardContainer.append(newCard);
      });

      newDeckBtn.addEventListener("click", () => window.location.reload());
    } catch (e) {
      `Error click new card button: ${e.message}`;
    }
  } catch (e) {
    console.log(`Error getting all cards: ${e.message}`);
  }
}

// -------------------
// POKEMON API
// -------------------

let pokeBaseURL = "https://pokeapi.co/api/v2";

// problem 1
async function getPokemon() {
  try {
    const pokemon = await axios.get(`${pokeBaseURL}/pokemon?limit=1302`);
    console.log(pokemon);
  } catch (e) {
    `Error getting pokemon: ${e}`;
  }
}

// problem 2
async function getRandomPokemon() {
  const pokemon = await axios.get(`${pokeBaseURL}/pokemon?limit=1302`);

  let pokemonUrls = [];

  for (let i = 0; i < 3; i++) {
    let randIdx = Math.floor(Math.random() * pokemon.data.results.length);
    let url = pokemon.data.results[randIdx].url;
    pokemonUrls.push(url);
  }

  const pokemonData = await Promise.all(
    pokemonUrls.map((url) => axios.get(url))
  );

  pokemonData.forEach((pokemon) => {
    data = pokemon.data;
    console.log(data);
  });
}

//   problem 3
async function getPokemonWithDesc() {
  try {
    const pokemon = await axios.get(`${pokeBaseURL}/pokemon?limit=1302`);

    let pokemonUrls = [];

    for (let i = 0; i < 3; i++) {
      let randIdx = Math.floor(Math.random() * pokemon.data.results.length);
      let url = pokemon.data.results[randIdx].url;
      pokemonUrls.push(url);
    }

    const pokemonData = await Promise.all(
      pokemonUrls.map((url) => axios.get(url))
    );

    const pokemonSpeciesUrl = await Promise.all(
      pokemonData.map((pokemon) => axios.get(pokemon.data.species.url))
    );

    pokemonSpeciesUrl.forEach((pokemon) => {
      let entry = pokemon.data.flavor_text_entries.find(
        (entry) => entry.language.name === "en"
      );

      let desc = entry ? entry.flavor_text : "No description";
      console.log(`${pokemon.data.name}: ${desc}`);
    });
  } catch (e) {
    `Error getting pokemons with descriptions: ${e.message}`;
  }
}

// problem 4
async function showPokemon() {
  try {
    const pokemon = await axios.get(`${pokeBaseURL}/pokemon?limit=1302`);

    const pokemonUrls = [];

    for (let i = 0; i < 3; i++) {
      let randIdx = Math.floor(Math.random() * pokemon.data.results.length);
      let url = pokemon.data.results[randIdx].url;
      pokemonUrls.push(url);
    }

    const allPokemonData = await Promise.all(
      pokemonUrls.map((url) => axios.get(url))
    );

    const namesWithImgs = allPokemonData.map((pokemonData) => ({
      name: pokemonData.data.name,
      img: pokemonData.data.sprites.front_default,
    }));

    const pokemonDesc = await Promise.all(
      allPokemonData.map((pokemon) => axios.get(pokemon.data.species.url))
    );

    pokemonDesc.forEach((pokemon, i) => {
      let pokemonCardContainer = document.getElementById(
        "pokemon-card-container"
      );
      let entry = pokemon.data.flavor_text_entries.find(
        (entry) => entry.language.name === "en"
      );

      let desc = entry ? entry.flavor_text : "No description";

      let newPokeCard = document.createElement("div");
      newPokeCard.className = "poke-card";

      let newPokeName = document.createElement("h3");
      newPokeName.textContent = namesWithImgs[i].name;

      let newPokeImg = document.createElement("img");
      newPokeImg.src = namesWithImgs[i].img;

      let newPokeDesc = document.createElement("p");
      newPokeDesc.textContent = desc;

      newPokeCard.append(newPokeName);
      newPokeCard.append(newPokeImg);
      newPokeCard.append(newPokeDesc);

      pokemonCardContainer.append(newPokeCard);
    });
  } catch (e) {
    `Error showing pokemon: ${e.message}`;
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  // card game
  await getOneCard();
  await getTwoCards();
  await getFullDeck();

  // pokemon
  const getPokemonBtn = document.getElementById("catch-them-all-btn");
  const pCardCon = document.getElementById("pokemon-card-container");

  await getPokemon();
  await getRandomPokemon();
  await getPokemonWithDesc();

  getPokemonBtn.addEventListener("click", async () => {
    pCardCon.innerHTML = "";
    await showPokemon();
  });
});
