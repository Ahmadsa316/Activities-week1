let pets = [];
let idCounter = 1;

const getAll = () => pets;

const findById = (id) => pets.find(p => p.id === parseInt(id));

const addOne = (name, species, age, color, weight) => {
  const newPet = { id: idCounter++, name, species, age, color, weight };
  pets.push(newPet);
  return newPet;
};

const updateOneById = (id, updates) => {
  const pet = findById(id);
  if (pet) {
    Object.assign(pet, updates);
    return pet;
  }
  return null;
};

const deleteOneById = (id) => {
  const index = pets.findIndex(p => p.id === parseInt(id));
  if (index !== -1) {
    pets.splice(index, 1);
    return true;
  }
  return false;
};

module.exports = {
  getAll,
  findById,
  addOne,
  updateOneById,
  deleteOneById
};
