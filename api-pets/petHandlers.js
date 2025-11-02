// Updated import
const Pet = require("./utilities"); // <- changed from "./petLib"

// GET /pets
const getAllPets = (req, res) => {
  const pets = Pet.getAll();
  res.json(pets);
};

// POST /pets
const createPet = (req, res) => {
  const { name, species, age, color, weight } = req.body;
  const newPet = Pet.addOne(name, species, age, color, weight);

  if (newPet) {
    res.json(newPet);
  } else {
    res.status(500).json({ message: "Failed to create pet" });
  }
};

// GET /pets/:petId
const getPetById = (req, res) => {
  const petId = req.params.petId;
  const pet = Pet.findById(petId);
  if (pet) {
    res.json(pet);
  } else {
    res.status(404).json({ message: 'Pet not found' });
  }
};

// PUT /pets/:petId
const updatePet = (req, res) => {
  const petId = req.params.petId;
  const { name, species, age, color, weight } = req.body;
  const updatedPet = Pet.updateOneById(petId, { name, species, age, color, weight });

  if (updatedPet) {
    res.json(updatedPet);
  } else {
    res.status(404).json({ message: "Pet not found" });
  }
};

// DELETE /pets/:petId
const deletePet = (req, res) => {
  const petId = req.params.petId;
  const isDeleted = Pet.deleteOneById(petId);

  if (isDeleted) {
    res.json({ message: "Pet deleted successfully" });
  } else {
    res.status(404).json({ message: "Pet not found" });
  }
};

module.exports = {
  getAllPets,
  getPetById,
  createPet,
  updatePet,
  deletePet,
};
