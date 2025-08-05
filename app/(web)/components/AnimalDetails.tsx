"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchAnimalById } from "@/lib/api";
import type { Animal } from "@/types/animal";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTriangleExclamation,
  faUtensils,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { capitalize } from "@/lib/helperFunction";
import { useMemo, useState } from "react";
import { AnimalDetailsProps } from "@/types/components";
import { Loading } from "./Loading";
import { Error } from "./Error";
import { Tabs } from "./Tabs";
import { ColorCircle } from "./ColorCircle";

export default function AnimalDetails({
  allAnimals,
  animalId,
  onClose,
  setSelectedAnimalId,
}: AnimalDetailsProps) {
  const [activeTab, setActiveTab] = useState<string>("Prey");

  const tabs = [
    { id: "Prey", label: "Prey", icon: faUtensils },
    { id: "Predators", label: "Predators", icon: faTriangleExclamation },
  ];

  const {
    data: animal,
    isLoading,
    error,
  } = useQuery<Animal>({
    queryKey: ["animal", animalId],
    queryFn: () => fetchAnimalById(animalId!),
    enabled: animalId !== null,
  });

  const animalMap = useMemo(() => {
    const map = new Map<number, Animal>();
    if (allAnimals) {
      allAnimals.forEach((a) => map.set(a.id, a));
    }
    return map;
  }, [allAnimals]);

  const renderAnimalList = (ids: number[]) => {
    return (
      <ul className="mx-4">
        {ids.map((id) => {
          const related = animalMap.get(id);
          return (
            <li
              key={id}
              className="hover:bg-neutral-100 rounded-lg cursor-pointer"
            >
              {related ? (
                <div
                  className="p-2 flex gap-2 justify-between items-center"
                  onClick={() => setSelectedAnimalId(related.id)}
                >
                  <ColorCircle color={related.color} size="sm" />
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-neutral-900">
                      {related.name}
                    </h3>
                    <p className="text-xs">{capitalize(related.species)}</p>
                  </div>
                </div>
              ) : (
                <em>Unknown animal #{id}</em>
              )}
            </li>
          );
        })}
      </ul>
    );
  };

  if (isLoading)
    return (
      <div className="border border-transparent absolute right-[10px] md:right-auto shadow-md md:relative md:shadow-none md:ml-2">
        <div className="w-80">
          <Loading />
        </div>
      </div>
    );
  if (error || !animal) return <Error />;

  return (
    <aside className="absolute right-[10px] md:right-auto shadow-md md:relative md:shadow-none md:ml-2 bg-neutral-50 rounded-lg border border-solid border-neutral-300">
      <header className="w-80 flex flex-row items-center justify-between bg-white rounded-t-lg border-b border-neutral-300 p-2">
        <h2 className="font-bold text-neutral-900 ml-2 mb-2 md:mb-0">
          {animal.name}
        </h2>
        <button
          aria-label="Close animal details"
          className="flex justify-center items-center cursor-pointer h-9 w-9 rounded-lg bg-neutral-50"
          onClick={onClose}
        >
          <FontAwesomeIcon icon={faXmark} className="!h-3 !w-3" />
        </button>
      </header>
      <section className="flex flex-col items-center mt-6">
        <ColorCircle color={animal.color} size="lg" className="!rounded-2xl" />
        <h3 className="font-bold text-neutral-900 text-lg mt-2">
          {animal.name}
        </h3>
        <p className="text-sm mt-1">{capitalize(animal.species)}</p>
      </section>
      <article>
        <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
        {activeTab === "Prey" && renderAnimalList(animal.prey)}
        {activeTab === "Predators" && renderAnimalList(animal.predators)}
      </article>
    </aside>
  );
}
