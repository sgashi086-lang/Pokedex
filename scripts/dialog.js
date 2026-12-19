function openDialog(index) {
    let dialog = document.getElementById('dialog');
    currentPokemon = index;
    dialog.innerHTML = getDialogTemplate(allPokemon[index]);
    dialog.showModal();
}

function closeDialog() {
    let dialog = document.getElementById('dialog');
    dialog.close();
}

function closeDialogByClickEvent() {
    let dialog = document.getElementById('dialog');
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) {
            closeDialog();
        }
    });
}

async function mainContentControll(tab) {
    const POKEMON = allPokemon[currentPokemon];
    let content = document.getElementById('main-content');

    if (tab == 'main') {
        content.innerHTML = getMainTemplate(POKEMON);
    } else if (tab == 'stats') {
        content.innerHTML = renderStats(POKEMON);
    } else if (tab == 'evo') {
        content.innerHTML = '<p>Loading evolution...</p>';
        let chain = await fetchEvoChain(POKEMON);
        content.innerHTML = renderEvoTemplate(chain);
    };
}

function getAbilities(abilities) {
    let html = '';
    for (let i = 0; i < abilities.length; i++) {
        html += `${(i > 0 ? ', ' : '') + abilities[i] .ability.name}`;
        
    }
    return html;
}

function renderStats(pokemon) {
    let html = '';
    for (let i = 0; i < pokemon.stats.length; i++) {
        html += getStatsTemplate(pokemon.stats[i]);
    }
    return html;
}