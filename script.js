let allPokemon = [];
let evoCache = {};
let currentPokemon = ""
let currentOffset = 20

function init() {
    fetchDataJson();
    closeDialogByClickEvent();
    renderHeader();
}

function renderHeader() {
    let header = document.getElementById('site-header');
    header.innerHTML += getHeaderTemplate();
}

async function fetchDataJson() {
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
    content.innerHTML = getListTemplate();
    for (let i = 0; i < allPokemon.length; i++) {
        let list = document.getElementById('pokemon-list')
        list.innerHTML += getPokemonTemplate(allPokemon[i], i);
    }
}

function getTypes(types) {
    let html = '';
    for (let i = 0; i < types.length; i++) {
        let id = types[i].type.url.split('/')[6];
        html += `<img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/${id}.png" alt="${types[i].type.name}">`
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
