// Je recupere le formulaire à travers le DOM pour pouvoir les manipuler
const modal = document.getElementById('plant-modal');

// Fonction pour derouler le formulaire qui etait invisible
export function openModal() {
    modal.classList.remove('hidden');
}

// Fonction pour cacher le formulaire qui etait affiché
export function closeModal() {
    modal.classList.add('hidden');
}

// Fonction pour afficher les plantes
export function displayPlants(plants) {
    // console.log("Affichage des cartes à venir :", plants);
    // Je recupere la grille dans mon le html
    const grid = document.getElementById('plants-grid');

    // je vide ma grille meme si elle est vide
    grid.innerHTML = '';

    // je gere le cas ou rien est trouvé
    if (plants.length === 0) {
        grid.innerHTML = `<p class="text-gray-500 col-span-full text-center py-10">Aucune plante trouvée.</p>`;
        return;
    }

    // je boucle sur chaque plante pour creer son html
    plants.forEach(plant => {
        // Gestion d'image
        const imageUrl = plant.image ? plant.image : 'https://via.placeholder.com/400x300?text=pas+d\'image';

        //Gestion du Badge de stock critique si la quantité est inferieur à un nombre donné
        const stockBadge = plant.quantity <= 5
            ? `<span class="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded shadow">Stock Critique</span>`
            : '';

        // Création de la carte HTML
        const cardHTML = `
            <article class="bg-white rounded-lg shadow-md overflow-hidden flex flex-col transition hover:shadow-lg">
                <div class="relative h-48 w-full bg-gray-200">
                    <img src="${imageUrl}" alt="${plant.name}" class="w-full h-full object-cover">
                    ${stockBadge}
                </div>
                <div class="p-4 flex flex-col flex-grow">
                    <div class="flex justify-between items-start mb-2">
                        <div>
                            <h3 class="text-lg font-bold text-gray-800 line-clamp-1">
                                ${plant.name}
                            </h3>
                            <p class="text-xs text-gray-500 italic line-clamp-1">
                                ${plant.scientificName || 'Nom inconnu'}
                            </p>
                        </div>
                        <span class="bg-green-100 text-green-800 text-xs px-2 py-1 rounded font-semibold whitespace-nowrap">
                            ${plant.category}
                        </span>
                    </div>
                    <div class="mt-auto pt-4 flex justify-between items-center border-t border-gray-100">
                        <div>
                            <p class="text-sm text-gray-500">
                                Prix: <span class="font-bold text-gray-800">
                                        ${plant.price} MAD
                                    </span>
                            </p>
                            <p class="text-sm text-gray-500">
                                Stock: <span class="font-bold text-gray-800">
                                        ${plant.quantity}
                                    </span>
                            </p>
                        </div>
                        <div class="flex gap-2">
                            <!-- Boutons avec des icônes -->
                            <button class="edit-btn text-blue-500 hover:text-blue-700 p-1" data-id="${plant.id}" aria-label="Modifier ${plant.name}">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                                </svg>
                            </button>
                            <button class="delete-btn text-red-500 hover:text-red-700 p-1" data-id="${plant.id}" aria-label="Supprimer ${plant.name}">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </article>
        `;

        // J'ajoute la carte au HTML de ma grille
        grid.innerHTML += cardHTML;
    });
}

// Fonction pour relier les kpi et les mettres à jour
export function updateKPIs(kpis) {
    // Je relie le kpi-references avec sa valeur
    document.getElementById('kpi-references').textContent = kpis.totalReferences;

    // Je relie kpi-quantity avec sa valeur total
    document.getElementById('kpi-quantity').textContent = kpis.totalQuantity;

    // Je relie kpi-value avec la valeur du total des valeurs avec quantites
    document.getElementById('kpi-value').textContent = kpis.totalValue.toFixed(2) + ' MAD';
}

// Fontion pour afficher les erreurs de validation
export function displayFormErrors(errors) {
    // les anciennes erreurs sont cachées
    document.querySelectorAll('.error-message').forEach(el => el.remove());
    document.querySelectorAll('.border-red-500').forEach(el => el.classList.remove('border-red-500'));

    // On parcourt les erreurs et on les affiches sous les champs
    for (const [field, message] of Object.entries(errors)) {
        const input = document.getElementById(`plant-${field}`);
        if (input) {
            const errorDiv = document.createElement('p');
            errorDiv.className = 'error-message text-red-500 text-xs mt-1';
            errorDiv.textContent = message;
            input.parentElement.appendChild(errorDiv);
            input.classList.add('border-red-500'); // border en rouge
        }
    }
}

// Fonction pour vider le formulaire
export function resetPlantForm() {
    document.getElementById('plant-form').reset();
    document.querySelectorAll('.error-message').forEach(el => el.remove());
    document.querySelectorAll('.border-red-500').forEach(el => el.classList.remove('border-red-500'));
}

// Fonction pour modifier une plante
export function fillFormForEdit(plant) {
    document.getElementById('plant-name').value = plant.name;
    document.getElementById('plant-scientific-name').value = plant.scientificName || '';
    document.getElementById('plant-category').value = plant.category;
    document.getElementById('plant-exposition').value = plant.exposition;
    document.getElementById('plant-quantity').value = plant.quantity;
    document.getElementById('plant-price').value = plant.price;
    document.getElementById('plant-image').value = plant.image || '';

    // Je change la modale
    document.querySelector('#plant-modal h2').textContent = "Modifier la plante";
}