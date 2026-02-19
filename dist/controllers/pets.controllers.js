import { pets } from "../data/pets.js";
const getPets = (req, res) => {
    const { species, adopted, maxAge, minAge } = req.query;
    let filterPets = pets;
    if (species) {
        filterPets = filterPets.filter((pet) => pet.species.toLowerCase() === species.toLowerCase());
    }
    if (adopted) {
        filterPets = filterPets.filter((pet) => pet.adopted === JSON.parse(adopted));
    }
    if (minAge) {
        filterPets = filterPets.filter((pet) => pet.age >= JSON.parse(minAge));
    }
    if (maxAge) {
        filterPets = filterPets.filter((pet) => pet.age <= JSON.parse(maxAge));
    }
    res.json(filterPets);
};
const getPetsById = (req, res) => {
    const { id } = req.params;
    const pet = pets.find((pet) => pet.id.toString() === id);
    if (pet) {
        res.send(pet);
    }
    else {
        res.status(404).json({ message: "no pet with that id" });
    }
};
export { getPets, getPetsById };
