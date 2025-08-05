"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconDefinition } from "@fortawesome/free-solid-svg-icons";

interface Tab {
  id: string;
  label: string;
  icon: IconDefinition;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export const Tabs = ({ tabs, activeTab, onTabChange }: TabsProps) => (
  <div role="tablist" className="bg-neutral-100 mx-4 mt-6 mb-4 p-1 rounded-md">
    {tabs.map((tab) => (
      <button
        role="tab"
        aria-selected={activeTab === tab.id}
        aria-controls={`${tab.id}-tabpanel`}
        key={tab.id}
        onClick={() => onTabChange(tab.id)}
        className={`w-1/2 p-1 text-sm rounded-sm ${
          activeTab === tab.id
            ? "bg-white shadow-[0_0_2px_0_#00000040]"
            : "cursor-pointer"
        }`}
      >
        <FontAwesomeIcon icon={tab.icon} />
        {tab.label}
      </button>
    ))}
  </div>
);
