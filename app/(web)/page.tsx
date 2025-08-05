"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchAnimals } from "@/lib/api";
import type { Animal } from "@/types/animal";
import React, { useMemo, useState } from "react";
import { AnimalCard } from "./components/AnimalCard";
import AnimalDetails from "./components/AnimalDetails";
import { useDebounce } from "../hooks/useDebounce";
import { SearchInput } from "./components/SearchInput";
import { Loading } from "./components/Loading";
import { Error } from "./components/Error";

export default function Home() {
  const [selectedAnimalId, setSelectedAnimalId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const {
    data: animals,
    isLoading,
    error,
  } = useQuery<Animal[]>({
    queryKey: ["animals"],
    queryFn: fetchAnimals,
  });

  const filteredAnimals = useMemo(() => {
    if (!animals) return [];

    if (searchTerm.length > 0 && searchTerm.length < 3) return animals;

    const searchTermLC = debouncedSearchTerm.toLowerCase();

    return animals.filter(
      (animal) =>
        animal.name.toLowerCase().includes(searchTermLC) ||
        animal.species.toLowerCase().includes(searchTermLC)
    );
  }, [animals, debouncedSearchTerm, searchTerm.length]);

  if (isLoading) return <Loading />;
  if (error) return <Error />;

  return (
    <main className="flex">
      <article className="bg-neutral-50 rounded-lg border border-solid border-neutral-300 w-full">
        <header className="flex flex-col md:flex-row flex-wrap items-center md:justify-between bg-white rounded-t-lg border-b border-neutral-300 p-2">
          <h2 className="font-bold text-neutral-900 ml-2 mb-2 md:mb-0">
            Animal Finder
          </h2>
          <SearchInput value={searchTerm} onChange={setSearchTerm} />
        </header>
        <div className="px-4 py-6 flex flex-wrap gap-4 justify-center">
          {filteredAnimals?.length ? (
            filteredAnimals?.map((animal) => (
              <AnimalCard
                key={animal.id}
                animal={animal}
                onDetailsClick={() => setSelectedAnimalId(animal.id)}
              />
            ))
          ) : (
            <p>No animals found.</p>
          )}
        </div>
      </article>
      {selectedAnimalId && (
        <AnimalDetails
          allAnimals={animals}
          animalId={selectedAnimalId}
          onClose={() => setSelectedAnimalId(null)}
          setSelectedAnimalId={setSelectedAnimalId}
        />
      )}
    </main>
  );
}
