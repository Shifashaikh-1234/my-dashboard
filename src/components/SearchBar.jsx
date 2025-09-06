import useDashboardStore from "../store/useDashboardStore";

export default function SearchBar() {
  const setSearch = useDashboardStore((s) => s.setSearch);

  return (
    <input
      type="text"
      placeholder="Search widgets..."
      onChange={(e) => setSearch(e.target.value)}
      className="border px-4 py-2 rounded-lg w-1/3 mb-6"
    />
  );
}
