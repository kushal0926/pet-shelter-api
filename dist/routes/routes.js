import { Router } from "express";
import { pets } from "../data/pets.js";
const queryRoutes = Router();
queryRoutes.get("/", (req, res) => {
    const { species, adopted, maxAge, minAge } = req.query;
    let filterPets = pets;
    if (species) {
        filterPets.filter((pet) => pet.species.toLowerCase() === species.toLowerCase());
    }
    if (adopted) {
        filterPets.filter((pet) => pet.adopted === JSON.parse(adopted));
    }
    if (minAge) {
        filterPets.filter((pet) => pet.age >= JSON.parse(minAge));
    }
    if (maxAge) {
        filterPets.filter((pet) => pet.age <= JSON.parse(maxAge));
    }
    res.json(filterPets);
});
queryRoutes.get("/:id", (req, res) => {
    const { id } = req.params;
    const pet = pets.find((pet) => pet.id.toString() === id);
    if (pet) {
        res.send(pet);
    }
    else {
        res.status(404).json({ message: "no pet with that id" });
    }
});
export default queryRoutes;
