"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const SearchInput = ({
  value,
  onChange,
  placeholder = "Search",
}: SearchInputProps) => (
  <form role="search" className="bg-neutral-100 rounded-lg">
    <label htmlFor="animal-search" className="sr-only">
      Search animals
    </label>
    <input
      placeholder={placeholder}
      className="p-2 pl-3 text-sm"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Search animals"
    />
    <FontAwesomeIcon icon={faSearch} className="cursor-pointer px-3" />
  </form>
);
