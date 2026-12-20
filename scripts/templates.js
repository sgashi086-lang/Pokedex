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
