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
        content.innerHTML = getLoadingEvoTemplate();
        let chain = await fetchEvoChain(POKEMON);
        content.innerHTML = renderEvoTemplate(chain);
    };
}

function getAbilities(abilities) {
    let html = '';
    for (let i = 0; i < abilities.length; i++) {
        html += `${(i > 0 ? ', ' : '') + abilities[i].ability.name}`;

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

async function fetchEvoChain(pokemon) {
    if (evoCache[pokemon.name]) {
        return evoCache[pokemon.name];
    }

    let speciesResponse = await fetch(pokemon.species.url)
    let speciesData = await speciesResponse.json();
    
    let evoResponse = await fetch(speciesData.evolution_chain.url);
    let evoData = await evoResponse.json();

    evoCache[pokemon.name] = evoData.chain;
    console.log("Aktueller Evo Cache:", evoCache);
    
    return evoData.chain;
}

function renderEvoTemplate(chain) {
    let html = getEvoContainerTemplate();
    let current = chain;
    while (current) {
        for (let i = 0; i < allPokemon.length; i++) {
            if (allPokemon[i].name == current.species.name) {
                html += getEvoTemplate(allPokemon[i]);
            }
        }
        current = current.evolves_to[0];
    }
    html += getCloseDivTemplate();
    return html;
}