// import { openModal, closeModal, displayPlants, updateKPIs } from "./ui.js";

export function calculateKPIs(plants) {
    const totalReferences = plants.length;
    const totalQuantity = plants.reduce((sum, plant) => sum + plant.quantity, 0);
    const totalValue = plants.reduce((sum, plant) => sum + (plant.price * plant.quantity), 0);

    return { totalReferences, totalQuantity, totalValue };
}