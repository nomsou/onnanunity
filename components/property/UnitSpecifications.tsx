"use client";
import { useState } from "react";
import type { UnitSpecification } from "@/types";
import { formatSpec } from "@/lib/format";
import { SPEC_ICONS } from "./icons";
const fields = [
  ["floorArea", "Floor area", "floorArea"],
  ["bedrooms", "Bedrooms", "bedrooms"],
  ["bedroomSizes", "Bedroom sizes", "bedrooms"],
  ["bathrooms", "Bathrooms", "bathrooms"],
  ["livingRooms", "Living rooms", "livingRooms"],
  ["livingRoomSizes", "Living room sizes", "livingRooms"],
  ["familyLounge", "Family lounge", "familyLounge"],
  ["kitchenArea", "Kitchen", "kitchen"],
  ["utilityArea", "Utility area", "utility"],
  ["pantryArea", "Pantry area", "pantry"],
  ["maidsRoomArea", "Maid’s room", "maidsRoom"],
  ["balconyArea", "Balcony area", "balcony"],
  ["terraceArea", "Terrace area", "terrace"],
] as const;
export default function UnitSpecifications({
  units,
}: {
  units: UnitSpecification[];
}) {
  const [index, setIndex] = useState(0);
  const unit = units[index];
  return (
    <>
      <div className="filters" role="group" aria-label="Unit specifications">
        {units.map((s, i) => (
          <button
            type="button"
            key={s.name}
            aria-pressed={i === index}
            aria-controls="unit-panel"
            onClick={() => setIndex(i)}
          >
            {s.name}
          </button>
        ))}
      </div>
      <dl className="spec-grid" id="unit-panel" aria-label={unit.name}>
        {fields.map(([key, label, icon]) => {
          const value = unit[key];
          if (value === undefined) return null;
          const Icon = SPEC_ICONS[icon];
          return (
            <div key={key}>
              <dt>
                <Icon aria-hidden size={18} />
                {label}
              </dt>
              <dd>
                {["bedrooms", "bathrooms", "livingRooms"].includes(key)
                  ? String(value)
                  : formatSpec(value)}
              </dd>
            </div>
          );
        })}
      </dl>
    </>
  );
}
