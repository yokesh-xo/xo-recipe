export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative max-w-xl mx-auto">
      <span className="absolute inset-y-0 left-4 flex items-center text-gray-400 text-lg">
        🔍
      </span>
      <input
        type="text"
        placeholder="Search recipes by name..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent text-gray-700 placeholder-gray-400 shadow-sm"
      />
    </div>
  );
}
