// lib/api.ts
import type { Animal, AnimalsResponse, AnimalResponse } from "@/types/animal";

const baseUrl = '/api'

export async function fetchAnimals(): Promise<Animal[]> {
  const response = await fetch(`${baseUrl}/animals`);
  if (!response.ok) throw new Error("Failed to fetch animals");
  const json: AnimalsResponse = await response.json();
  return json.data;
}

export async function fetchAnimalById(id: number): Promise<Animal> {
  const response = await fetch(`${baseUrl}/animals/${id}`);
  if (!response.ok) throw new Error("Failed to fetch animal");
  const json: AnimalResponse = await response.json();
  return json.data;
}
