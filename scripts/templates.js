function getPokemonTemplate(pokemon) {
    return `
        <li>
            <button class="card" aria-label="${pokemon.name}" data-id="card">
            ${pokemon.name}
            <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
            <div>${getTypes(pokemon.types)}</div>
            </button>
        </li>
    `
}