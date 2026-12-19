let allPokemon = [];
let currentPokemon = ""
let currentOffset = 20

function init() {
    fenchDataJson();
    closeDialogByClickEvent();
}

async function fenchDataJson() {
    let response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20&offset=0")
    let data = await response.json();
    for (let i = 0; i < data.results.length; i++) {
        await fetchPokemonDetails(data.results[i].url);
    }
    renderPokemon();
    console.log(allPokemon);
}

async function fetchPokemonDetails(url) {
    let response = await fetch(url);
    let data = await response.json();
    allPokemon.push(data);
}

function renderPokemon() {
    let content = document.getElementById('content');
    content.innerHTML = `<ul id="pokemon-list" ></ul>`
    for (let i = 0; i < allPokemon.length; i++) {
        let list = document.getElementById('pokemon-list')
        list.innerHTML += getPokemonTemplate(allPokemon[i], i);
    }
}

function getTypes(types) {
    let html = '';
    for (let i = 0; i < types.length; i++) {
        html += `<span>${types[i].type.name}</span>`
    }
    return html;
}

async function loadMorePokemon() {
    let response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=20&offset=${currentOffset}`);
    let data = await response.json();
    for (let i = 0; i < data.results.length; i++) {
        await fetchPokemonDetails(data.results[i].url);
    }
    renderPokemon();
    currentOffset += 20;
    
}
