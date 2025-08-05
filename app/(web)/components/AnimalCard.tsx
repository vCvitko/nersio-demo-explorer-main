"use client";

import { capitalize } from "@/lib/helperFunction";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInfoCircle } from "@fortawesome/free-solid-svg-icons";
import { AnimalCardProps } from "@/types/components";
import { ColorCircle } from "./ColorCircle";

export const AnimalCard = ({ animal, onDetailsClick }: AnimalCardProps) => {
  return (
    <article
      className="bg-white w-full sm:basis-[calc(50%-1rem)] lg:basis-[calc(33%-1rem)] xl:basis-[calc(25%-1rem)] p-4 border-1 border-neutral-200
             rounded-lg text-xs"
    >
      <header className="flex gap-2 justify-between items-center">
        <ColorCircle color={animal.color} />
        <div className="flex-1">
          <h2 className="text-base font-bold text-neutral-900">
            {animal.name}
          </h2>
          <p>{capitalize(animal.species)}</p>
        </div>
        <button
          arial-label={`View details for ${animal.name}`}
          className="flex justify-center items-center cursor-pointer h-9 w-9 rounded-lg bg-neutral-50"
          onClick={onDetailsClick}
        >
          <FontAwesomeIcon className="!h-4 !w-4" icon={faInfoCircle} />
        </button>
      </header>
      <hr className="my-4 border-neutral-200" />
      <dl>
        <div className="flex justify-between items-center">
          <dt className="pr-2">Size</dt>
          <div className="flex-1 border-b border-dashed border-neutral-200"></div>
          <dd className="pl-2">{capitalize(animal.size)}</dd>
        </div>
        <div className="flex justify-between items-center mt-2">
          <dt className="pr-2">Prey</dt>
          <div className="flex-1 border-b border-dashed border-neutral-200"></div>
          <dd className="pl-2">{animal.prey.length}</dd>
        </div>
        <div className="flex justify-between items-center mt-2">
          <dt className="pr-2">Predators</dt>
          <div className="flex-1 border-b border-dashed border-neutral-200"></div>
          <dd className="pl-2">{animal.predators.length}</dd>
        </div>
      </dl>
    </article>
  );
};
