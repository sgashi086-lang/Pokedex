let allPokemon = [];
let currentPokemon = ""
let evoCache = {};
let speciesCache = {};
let currentOffset = 20

function init() {
    fetchDataJson();
    closeDialogByClickEvent();
    renderHeader();
    renderLoadingScreen();
    renderFooter();
}

function renderHeader() {
    let header = document.getElementById('site-header');
    header.innerHTML += getHeaderTemplate();
}

function searchPokemon() {
    let input = document.getElementById('search-input');
    let search = input.value.trim().toLowerCase();
    renderSearchHint('');
    if (search.length > 0 && search.length < 3) {
        renderSearchHint('At least 3 letters!');
        renderPokemon();
        return;
    }
    if (search.length === 0) return renderPokemon();
    renderFiltered(search);
}

function renderSearchHint(text) {
    let hint = document.getElementById('search-hint');
    hint.innerHTML = text;
}

function renderFiltered(search) {
    let filtered = allPokemon.filter(pokemon => pokemon.name.includes(search));
    renderSearchResults(filtered);
}

function renderSearchResults(filtered) {
    let content = document.getElementById('content');
    if (filtered.length === 0) {
        content.innerHTML = getNotFoundTemplate();
    } else {
        content.innerHTML = getListTemplate();
        for (let i = 0; i < filtered.length; i++) {
            let list = document.getElementById('pokemon-list')
            list.innerHTML += getPokemonTemplate(filtered[i], allPokemon.indexOf(filtered[i]));
        }
    }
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
        html += getTypesImgTemplate(id, types[i].type.name);
    }
    return html;
}

async function loadMorePokemon() {
    let button = document.getElementById('load-more-button');
    button.disabled = true;
    let screen = document.getElementById('loading-screen');
    screen.classList.remove('d-none');
    await fetchMorePokemon();
    renderPokemon();
    currentOffset += 20;
    screen.classList.add('d-none');
    document.getElementById('search-input').value = '';
}

async function fetchMorePokemon() {
    let response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=20&offset=${currentOffset}`);
    let data = await response.json();
    for (let i = 0; i < data.results.length; i++) {
        await fetchPokemonDetails(data.results[i].url);
    }
}

function renderLoadingScreen() {
    let loadingScreen = document.getElementById('loading-screen');
    loadingScreen.innerHTML += getLoadingScreenTemplate();
}

function renderFooter() {
    let footer = document.getElementById('site-footer');
    footer.innerHTML += getFooterTemplate();
}