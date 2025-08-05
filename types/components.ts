import type { Animal } from "./animal";

export interface AnimalCardProps {
  animal: Animal;
  onDetailsClick: () => void;
}

export interface AnimalDetailsProps {
  allAnimals: Animal[] | undefined;
  animalId: number | null;
  onClose: () => void;
  setSelectedAnimalId: (id: number) => void;
}