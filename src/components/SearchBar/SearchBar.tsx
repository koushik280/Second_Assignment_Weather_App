import { Search } from "lucide-react";
import type { SearchBarProps } from "../../typescript/interface/searchbar.interface";

export default function SearchBar({
  value,
  onChange,
  onSearch,
  disabled,
}: SearchBarProps) {
  return (
    <form
      className="flex items-center gap-2 mb-6"
      onSubmit={(e) => {
        e.preventDefault(); // stop page reload
        onSearch();
      }}
    >
      {/* Input field */}
      <input
        type="text"
        placeholder="Search"
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 rounded-full px-4 py-2 text-gray-700 outline-none disabled:opacity-60"
      />

      {/* Search button */}
      <button
        type="submit"
        disabled={disabled}
        className="bg-white text-indigo-600 p-2 rounded-full hover:bg-gray-100 disabled:opacity-60"
      >
        <Search size={18} />
      </button>
    </form>
  );
}
