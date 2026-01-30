"use client";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="my-4">
      <label htmlFor="search" className="sr-only">
        Search articles
      </label>
      <input
        id="search"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search articles..."
        className="w-full border rounded px-3 py-2 focus:outline-none focus:ring"
      />
    </div>
  );
}
