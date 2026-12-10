// J'importe les fonctions dont j'ai besoin depuis les autres fichiers js
import { openModal, closeModal, displayPlants, updateKPIs, displayFormErrors, resetPlantForm, fillFormForEdit } from "./ui.js";
import { calculateKPIs, filterAndSortPlants, validatePlantData } from "./main.js";
import { getCoordinates, getWeather } from "./api-meteo.js";

let plantsData = [];
let editingPlantID = null; // Variable pour savoir si on modifie

// Je vise l'input de recher pour pouvoir le manipuler
const searchInput = document.getElementById('search-input');

// Je vise la selection de categories
const categoryFilter = document.getElementById('filter-category');

// Je vise la selection du tri
const sortOrder = document.getElementById('sort-order');

// Fonction qui met à jour l'affichage
function renderApp() {

    // Je recupere les valeurs actuelles de la recherche et des filtres
    const searchTerm = searchInput.value;
    const category = categoryFilter.value;
    const sortBy = sortOrder.value;

    //Je filtre et trie les donnees
    const filteredPlants = filterAndSortPlants(plantsData, searchTerm, category, sortBy);

    // J'affiche le resultat
    displayPlants(filteredPlants);
}

// Fonction async pour charger notre tableau de données plantsData
async function loadPlants() {
    // Si les données existent dans le localStorage
    const localData = localStorage.getItem('floraDesk_plants');

    if (localData) {
        try {
            // S'ils existent je les utilise
            plantsData = JSON.parse(localData);
            console.log("Données chargées depuis le localStorage");
            renderApp();
            updateKPIs(calculateKPIs(plantsData));
            return; // Pas de besoin de fetch
        } catch (e) {
            console.error("Erreur de lecture localStorage, on recharge le JSON", e);
            localStorage.removeItem('floraDesk_plants'); // Nettoyé si c'est corrompu
        }
    }

    // Sinon je fetch normalement
    try {
        const response = await fetch('./data/plants.json');

        if (!response.ok) throw new Error('Erreur réseau');

        const data = await response.json();

        plantsData = data.plants;

        renderApp();
        updateKPIs(calculateKPIs(plantsData));

        // const kpis = calculateKPIs(plantsData);
        // updateKPIs(kpis);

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

const plantForm = document.getElementById('plant-form');

plantForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Je recupere les valeurs du formulaire
    const newPlant = {
        name: document.getElementById('plant-name').value.trim(),
        scientificName: document.getElementById('plant-scientific-name').value,
        category: document.getElementById('plant-category').value,
        exposition: document.getElementById('plant-exposition').value,
        quantity: document.getElementById('plant-quantity').value,
        price: document.getElementById('plant-price').value,
        image: document.getElementById('plant-image').value.trim()
    };

    // Je valide avec Regex
    const errors = validatePlantData(newPlant);

    if (Object.keys(errors).length > 0) {
        // Si erreurs, on les affiche et on arrête
        displayFormErrors(errors);

        return;
    }

    // Nouveau : Gestion de l'ajout ou de la modification
    if (editingPlantID) {
        // Mode Modification
        const index = plantsData.findIndex(p => String(p.id) === String(editingPlantID));
     if (index !== -1) {
            newPlant.id = editingPlantID; // On garde le même ID
            newPlant.quantity = parseInt(newPlant.quantity);
            newPlant.price = parseFloat(newPlant.price);
            plantsData[index] = newPlant; // Je remplace l'ancienne plante
            console.log("Plante modifiée :", newPlant);
        }
    } else {
        // Mode Ajout
        newPlant.id = crypto.randomUUID();
        newPlant.quantity = parseInt(newPlant.quantity);
        newPlant.price = parseFloat(newPlant.price);
        plantsData.push(newPlant);
        console.log("Nouvelle plante ajoutée :", newPlant);
    }   

    // Je reinitialise l'etat d'edition
    editingPlantID = null;
    document.querySelector('#plant-modal h2').textContent = "Ajouter une plante"; // Je remet le titre

    // Je mets tout à jour
    renderApp();
    updateKPIs(calculateKPIs(plantsData));

    // Sauvegarde dans le localStorage
    localStorage.setItem('floraDesk_plants', JSON.stringify(plantsData));
    resetPlantForm();
    closeModal();
});

const plantsGrid = document.getElementById('plants-grid');

plantsGrid.addEventListener('click', (e) => {
    // Je verifie si l'element est un bouton de suppression
    const deleteBtn = e.target.closest('.delete-btn');

    //Je geres le bouton Modifier
    const editBtn = e.target.closest('.edit-btn');

    if (editBtn) {
        const plantId = editBtn.getAttribute('data-id');
        const plantToEdit = plantsData.find(p => p.id === plantId);

        if (plantToEdit) {
            editingPlantID = plantId; // Je sauvegarde l'ID
            fillFormForEdit(plantToEdit); // Je remplit le formulaire
            openModal(); // J'ouvre la modale
        }
    }

    if (deleteBtn) {
        const plantId = deleteBtn.getAttribute('data-id');

        // Demande de confirmation
        const confirmDelete = confirm("Êtes-vous sûr de vouloir supprimer cette plante?");

        if (confirmDelete) {
            // Je filtre le tableau pour retirer la plante avec cet ID
            plantsData = plantsData.filter(plant => plant.id !== plantId);

            // Je mets à jour
            renderApp();
            updateKPIs(calculateKPIs(plantsData));

            // Je sauvegarde dans le localStorage
            localStorage.setItem('floraDesk_plants', JSON.stringify(plantsData));

            console.log("Plante supprimé. ID:", plantId);
        }
    }
});

// Gestion de la météo
const weatherBtn = document.getElementById('search-weather-btn');
const cityInput = document.getElementById('city-input');
const weatherDisplay = document.getElementById('weather-display');

async function fetchAndDisplayWeather(city) {
    if (!city) {
        weatherDisplay.innerHTML = `<p class="text-red-500">Vueillez saisir une ville.</p>`;
        return;
    }

    // const city = cityInput.value.trim();

    weatherDisplay.innerHTML = `<p class="text-gray-500 animate-pulse">Chargement de la météo...</p>`;

    try {
        const coords = await getCoordinates(city);

        const weather = await getWeather(coords.lat, coords.lon);

        let conseil = "";
        if (weather.temperature > 30) conseil = "Forte chaleur : surveiller l'hydratation.";
        else if (weather.precipitation > 0) conseil = "Risque de pluie : réduire l'arrosage extérieur.";
        else if (weather.temperature <= 0) conseil = "Attention, Neige !!!"
        else conseil = "Condition normales, arrosage habituel.";

        weatherDisplay.innerHTML = `
            <div class="text-center">
                    <h3 class="text-lg font-bold text-gray-800">${coords.name}, ${coords.country}</h3>
                    <p class="text-3xl font-bold text-blue-600 mt-2">${weather.temperature}°C</p>
                    <p class="text-sm text-gray-600">Vent : ${weather.windspeed} km\/h</p>
                    <p class="text-sm text-gray-600">Précipitations : ${weather.precipitation || 0} mm</p>
                    <p class="mt-2 text-sm text-green text-gray-700 font-semibold bg-green-50 p-2 rounded">${conseil}</p>
                </div>
        `;

        localStorage.setItem('floraDesk_city', city);

    } catch (error) {
        let errorMessage = "Une erreur est survenue.";

        if (error.message.includes("Failed to fetch") || !navigator.onLine) {
            errorMessage = "Erreur de connexion. Vueillez vérifier votre réseau."
        } else if (error.message.includes("Ville introuvable")) {
            errorMessage = error.message;
        }

        weatherDisplay.innerHTML = `<p class="text-red-500 font-bold">${error.message}</p>`;
    }
}

weatherBtn.addEventListener('click', () => {
    fetchAndDisplayWeather(cityInput.value.trim());
});

// Chargement de la Meteo par defaut
// Je recupere la ville sauvé ou Safi par defaut
const savedCity = localStorage.getItem('floraDesk_city') || "Safi";
cityInput.value = savedCity;
fetchAndDisplayWeather(savedCity);