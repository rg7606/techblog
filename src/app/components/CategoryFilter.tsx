"use client";

interface CategoryFilterProps {
  categories: string[];
  active: string;
  onChange: (category: string) => void;
}

export default function CategoryFilter({
  categories,
  active,
  onChange,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 my-4">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onChange(category)}
          className={`px-3 py-1 rounded text-sm border ${
            active === category
              ? "bg-black text-white"
              : "bg-white text-black"
          }`}
          aria-pressed={active === category}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
