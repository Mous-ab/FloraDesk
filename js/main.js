// import { openModal, closeModal, displayPlants, updateKPIs } from "./ui.js";

export function calculateKPIs(plants) {
    const totalReferences = plants.length;
    const totalQuantity = plants.reduce((sum, plant) => sum + plant.quantity, 0);
    const totalValue = plants.reduce((sum, plant) => sum + (plant.price * plant.quantity), 0);

    return { totalReferences, totalQuantity, totalValue };
}

// Fonction de Recherche, filtre et tri
export function filterAndSortPlants(plants, searchTerm, category, sortBy) {
    // Je copie le tableau pour bien le garder à l'origine
    let result = [...plants];

    // J'applique la rechrche textuelle
    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        result = result.filter(plant =>
            plant.name.toLowerCase().includes(term) ||
            (plant.scientificName && plant.scientificName.toLowerCase().includes(term))
        );
    }

    // J'applique le filtre par catégorie
    if (category !== 'all') {
        result = result.filter(plant => plant.category === category);
    }

    // J'applique le tri
    result.sort((a,b) => {
        switch (sortBy) {
            case 'name-asc': return a.name.localeCompare(b.name);
            case 'name-desc': return b.name.localeCompare(a.name);
            case 'price-asc': return a.price - b.price;
            case 'price-desc': return b.price - a.price;
            case 'quantity-asc': return a.quantity - b.quantity;
            case 'quantity-desc': return b.quantity - a.quantity;
            default: return 0;
        }
    });

    return result;
}