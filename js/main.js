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
        // j'utilise toLowercase pour matcher le terme recherché avec les noms
        const term = searchTerm.toLowerCase();

        // filtrer pour retrouver le terme: soit c'est le nom soit c'est le nom scientific
        result = result.filter(plant =>
            plant.name.toLowerCase().includes(term) ||
            (plant.scientificName && plant.scientificName.toLowerCase().includes(term))
        );
    }

    // J'applique le filtre par catégorie
    if (category !== 'all') {
        result = result.filter(plant => plant.category === category);
    }

    // J'applique le tri suivant le cas demandé.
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

export function validatePlantData(plant) {
    const errors = {};

    // Regex pour le nom : au moins 2 caractéres
    const nameRegex = /^[a-zA-ZÀ-ÿ\s-]{2,50}$/;

    if (!nameRegex.test(plant.name)) {
        errors.name = "Le nom doit contenir au moins 2 lettres (pas de chiffres).";
    }

    // Regex pour le prix : nombre positif, entier ou avec 1 ou 2 déciamles
    const priceRegex = /^\d+(\.\d{1,2})?$/;

    if(!priceRegex.test(plant.price) || parseFloat(plant.price) <= 0) {
        errors.price = "Le prix doit être un nombre positif valide (ex: 15 ou 15.50).";
    }

    // Regex pour la quantité : uniquement des chiffres entiers
    const quantityRegex = /^\d+$/;

    if (!quantityRegex.test(plant.quantity) || parseInt(plant.quantity) < 0) {
        errors.quantity = "La quantité doit être un entier positif.";
    }

    // validation de l'url
    if (plant.image && plant.image.trim() != '') {
        // const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
        const urlRegex = /^https?:\/\/[^\s\/?#.]+\.[^\s"'<>]+$/i;
        if (!urlRegex.test(plant.image)) {
            errors.image = "L'URL de l'image n'est pas valide."
        }
    }

    return errors; // retourner un objet avec les erreurs ou vide, si tout est bon
}