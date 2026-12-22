// HEADER

function getHeaderTemplate() {
    return `
        <img src="./assets/icons/ball_transparent.png" alt="Pokeball Icon">
        <h1>Pokedex</h1>
        <div class="search-wrapper">
            <div>
                <input type="text" id="search-input" data-id="search-input" placeholder="Search Pokemon" oninput="searchPokemon()">
                <button aria-label="Search Pokemon" data-id="search-button" onclick="searchPokemon()">Search</button>
            </div>
            <span id="search-hint"></span>
        </div>
    `
}

// SEARCH

function getNotFoundTemplate() {
    return `
        <p data-id="not-found">No match found.</p>
    `    
}

// LOADING SCREEN

function getLoadingScreenTemplate() {
    return `
        <p>Loading Pokémon...</p>
    `
}

// POKEMON

function getPokemonTemplate(pokemon, i) {
    return `
        <li>
            <button class="card" aria-label="${pokemon.name}" data-id="card" onclick="openDialog(${i})">
                ${pokemon.name}
                <img src="${pokemon.sprites.other['official-artwork'].front_default}" alt="${pokemon.name}">
                <div class="card-types">${getTypes(pokemon.types)}</div>
            </button>
        </li>
    `
}

function getListTemplate() {
    return `
        <ul id="pokemon-list" ></ul>
        <button class="load-more-button" id="load-more-button" data-id="load-more-button" onclick="loadMorePokemon()">Load more</button>
    `
}

function getTypesImgTemplate(id, typeName) {
    return `
        <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/${id}.png" alt="${typeName}">
    `
}

// FOOTER

function getFooterTemplate() {
    return `
        ${getFooterNavTemplate()}
        <img src="./assets/icons/ball_transparent.png" alt="Pokeball Icon">
        ${getCopyrightTemplate()}
    `
}

function getFooterNavTemplate() {
    return `
        <nav class="footer-nav">
            <ul>
                <li><a href="./sites/imprint.html">Imprint</a></li>
                <li><a href="./sites/cookies.html">Cookies</a></li>
            </ul>
        </nav>
    `
}

function getCopyrightTemplate() {
    return `
        <div class="copyright">
            <span>&copy; Pokedex</span>
            <p>Sytrim Gashi</p>
        </div>
    `
}