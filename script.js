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
    renderPokemon();
}

async function fetchPokemonDetails(url) {
    let response = await fetch(url);
    let data = await response.json();
    allPokemon.push(data);
}

function renderPokemon() {
    console.log(allPokemon);
    let content = document.getElementById('content');
    content.innerHTML = `<ul id="pokemon-list" ></ul>`
    for (let i = 0; i < allPokemon.length; i++) {
        let list = document.getElementById('pokemon-list')
        list.innerHTML += getPokemonTemplate(allPokemon[i]);
    }
}

function getPokemonTemplate(pokemon) {
    return `
        <li>
            <button aria-label="${pokemon.name}" data-id="card">
            ${pokemon.name}
            <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
            ${getTypes(pokemon.types)}
            </button>
        </li>
    `
}

function getTypes(types) {
    let html = '';
    for (let i = 0; i < types.length; i++) {
        html += `<span>${types[i].type.name}</span>`
    }
    return html;
}
