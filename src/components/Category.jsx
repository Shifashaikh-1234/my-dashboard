import Widget from "./Widget";
import useDashboardStore from "../store/useDashboardStore";
import AddWidgetModal from "./AddWidgetModal";

export default function Category({ category }) {
  const toggleModal = useDashboardStore((s) => s.toggleModal);

  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-bold">{category.title}</h2>
        <button
          onClick={toggleModal}
          className="px-3 py-1 bg-blue-500 text-white rounded"
        >
          + Add Widget
        </button>
      </div>

      <div className="flex flex-wrap gap-4">
        {category.widgets.map((w) => (
          <Widget key={w.id} widget={w} categoryId={category.id} />
        ))}
      </div>

      {/* Modal */}
      <AddWidgetModal categoryId={category.id} />
    </div>
  );
}
