const modal = document.getElementById('plant-modal');

export function openModal() {
    modal.classList.remove('hidden');
}

export function closeModal() {
    modal.classList.add('hidden');
}

export function displayPlants(plants) {
    console.log("Affichage des cartes à venir :", plants);
}