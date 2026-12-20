
function getDialogTemplate(pokemon) {
    return `
        <div class="dialog-container" id="dialog-container">
            <div class="dialog-header">
                <h2>${pokemon.name}</h2>
                <span>${pokemon.stats[0].base_stat} ${pokemon.stats[0].stat.name}</span>
            </div>
            <div class="dialog-img">
                <img src="${pokemon.sprites.other['official-artwork'].front_default}" alt="${pokemon.name}">
            </div>
            <div class="dialog-main">
                <div class="main-control">
                    <button onclick="mainContentControll('main')">main</button>
                    <button onclick="mainContentControll('stats')">stats</button>
                    <button onclick="mainContentControll('evo')">evo chain</button>
                </div>
                <div class="main-content" id="main-content">
                    ${getMainTemplate(pokemon)}
                </div>
            </div>
            <div class="dialog-footer">
                <button onclick="closeDialog()">X</button>
            </div>
        </div>
    `;
}

function getMainTemplate(pokemon) {
    return `
        <p>Height: ${pokemon.height}</p>
        <p>Weight: ${pokemon.weight}</p>
        <p>Base Experience: ${pokemon.base_experience}</p>
        <p>Abilities: ${getAbilities(pokemon.abilities)}</p>
    `
}

function getStatsTemplate(stat) {
    return `
        <p>${stat.stat.name}: ${stat.base_stat}</p>
    `
}

function getEvoTemplate(pokemon) {
    return `
        <div class="evo-box">
            <p>${pokemon.name}</p>
            <img src="${pokemon.sprites.other['official-artwork'].front_default}" alt="${pokemon.name}">
        </div>
    `;
}