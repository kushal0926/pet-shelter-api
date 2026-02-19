import type { Request, Response } from "express";
import { Pet, pets } from "../data/pets.js";

type PetQueryParams = {
  species?: string;
  adopted?: "true" | "false";
  minAge?: string;
  maxAge?: string;
};

const getPets = (
  req: Request<{ species: string }, unknown, {}, PetQueryParams>,
  res: Response<Pet[] | { message: string }>,
): void => {
  const { species, adopted, maxAge, minAge } = req.query;

  let filterPets: Pet[] = pets;

  if (species) {
    filterPets = filterPets.filter(
      (pet: Pet): boolean =>
        pet.species.toLowerCase() === species.toLowerCase(),
    );
  }
  if (adopted) {
    filterPets = filterPets.filter(
      (pet: Pet): boolean => pet.adopted === JSON.parse(adopted),
    );
  }

  if (minAge) {
    filterPets = filterPets.filter(
      (pet: Pet): boolean => pet.age >= JSON.parse(minAge),
    );
  }

  if (maxAge) {
    filterPets = filterPets.filter(
      (pet: Pet): boolean => pet.age <= JSON.parse(maxAge),
    );
  }

  res.json(filterPets);
};

const getPetsById = (
  req: Request<{ id: string }>,
  res: Response<Pet | { message: string }>,
): void => {
  const { id } = req.params;

  const pet = pets.find((pet: Pet): boolean => pet.id.toString() === id);

  if (pet) {
    res.send(pet);
  } else {
    res.status(404).json({ message: "no pet with that id" });
  }
};

export { getPets, getPetsById };
