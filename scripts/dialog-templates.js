
function getDialogTemplate(pokemon) {
    return `
        <div class="dialog-container" id="dialog-container">
            ${getDialogHeaderTemplate(pokemon)}
            <div class="dialog-img">
                <img src="${pokemon.sprites.other['official-artwork'].front_default}" alt="${pokemon.name}">
            </div>
            ${getDialogMainTemplate(pokemon)}
            ${getDialogFooterTemplate(pokemon)}
        </div>
    `;
}

function getDialogHeaderTemplate(pokemon) {
    return `
        <div class="dialog-header">
            <h2>${pokemon.name}</h2>
            <span>${pokemon.stats[0].base_stat} ${pokemon.stats[0].stat.name}</span>
        </div>
    `
}

function getDialogMainTemplate(pokemon) {
    return `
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
    `
}

function getDialogFooterTemplate() {
        return `
            <div class="dialog-footer">
                <button onclick="closeDialog()">X</button>
            </div>
        `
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

function getLoadingEvoTemplate() {
    return '<p>Loading evolution...</p>'
}

function getEvoContainerTemplate() {
    return '<div class="evo-container">'
}

function getEvoTemplate(pokemon) {
    return `
        <div class="evo-box">
            <p>${pokemon.name}</p>
            <img src="${pokemon.sprites.other['official-artwork'].front_default}" alt="${pokemon.name}">
        </div>
    `;
}

function getCloseDivTemplate() {
    return '</div>'
}