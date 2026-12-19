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