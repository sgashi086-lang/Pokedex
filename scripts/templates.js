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
        <button class="load-more-button" data-id="load-more-button" onclick="loadMorePokemon()">Load more</button>
    `
}

function getHeaderTemplate() {
    return `
        <h1>Pokedex</h1>
        <input type="text" data-id="search-input" placeholder="Search Pokemon">
        <button data-id="search-button">Search</button>
    `
}