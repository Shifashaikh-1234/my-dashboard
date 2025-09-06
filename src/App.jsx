import useDashboardStore from "./store/useDashboardStore";
import Category from "./components/Category";
import SearchBar from "./components/SearchBar";

function App() {
  const { categories, searchQuery } = useDashboardStore();

  const filteredCategories = categories.map((cat) => ({
    ...cat,
    widgets: cat.widgets.filter((w) =>
      w.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }));

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">📊 CNAPP Dashboard</h1>
      <SearchBar />
      <div className="space-y-8">
        {filteredCategories.map((cat) => (
          <Category key={cat.id} category={cat} />
        ))}
      </div>
    </div>
  );
}

export default App;
