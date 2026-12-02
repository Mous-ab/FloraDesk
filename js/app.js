import { calculateKPIs } from "./main.js";
import { openModal, closeModal, displayPlants } from "./ui.js";

let plantsData = [];

async function loadPlants() {
    try {
        const response = await fetch('./data/plants.json');

        if (!response.ok) throw new Error('Erreur réseau');

        const data = await response.json();

        plantsData = data.plants;

        console.log("Données chargées :", plantsData);

        displayPlants(plantsData);


    } catch (error) {
        console.error("Erreur", error.message);
    }
}

const openModalBtn = document.getElementById('open-modal-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const cancelModalBtn = document.getElementById('cancel-modal-btn');

openModalBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);
cancelModalBtn.addEventListener('click', closeModal);

loadPlants();