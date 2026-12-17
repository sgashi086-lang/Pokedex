let allPokemon = [];
let currentPokemon = ""

function init() {
    fenchDataJson();
}

async function fenchDataJson() {
    let response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20&offset=0")
    let data = await response.json();
    for (let i = 0; i < data.results.length; i++) {
        await fetchPokemonDetails(data.results[i].url);
    }
}

async function fetchPokemonDetails(url) {
    let response = await fetch(url);
    let data = await response.json();
    allPokemon.push(data);
}
console.log(allPokemon);
