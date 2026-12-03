import { openModal, closeModal, displayPlants, updateKPIs } from "./ui.js";
import { calculateKPIs, filterAndSortPlants } from "./main.js";

let plantsData = [];

const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('filter-category');
const sortOrder = document.getElementById('sort-order');

// Fonction qui met à jour l'affichage
function renderApp() {

    // Je recupere les valeurs actuelles des filtres
    const searchTerm = searchInput.value;
    const category = categoryFilter.value;
    const sortBy = sortOrder.value;

    //Je filtre et trie les donnees
    const filteredPlants = filterAndSortPlants(plantsData, searchTerm, category, sortBy);

    // J'affiche le resultat
    displayPlants(filteredPlants);
}

async function loadPlants() {
    try {
        const response = await fetch('./data/plants.json');

        if (!response.ok) throw new Error('Erreur réseau');

        const data = await response.json();

        plantsData = data.plants;

        renderApp();

        const kpis = calculateKPIs(plantsData);
        updateKPIs(kpis);

    } catch (error) {
        console.error("Erreur", error.message);
    }
}

// Evenements que je geres
const openModalBtn = document.getElementById('open-modal-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const cancelModalBtn = document.getElementById('cancel-modal-btn');

openModalBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);
cancelModalBtn.addEventListener('click', closeModal);

// Ecouteurs pour la recherche et filtres
searchInput.addEventListener('input', renderApp);
categoryFilter.addEventListener('change', renderApp); // declenchée à chaque lettre tappée
sortOrder.addEventListener('change', renderApp);

loadPlants();