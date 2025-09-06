import useDashboardStore from "../store/useDashboardStore";
import { useState } from "react";

export default function AddWidgetModal({ categoryId }) {
  const { toggleModal, modalOpen, getAllWidgets, addWidget, categories } =
    useDashboardStore();
  const allWidgets = getAllWidgets();

  const category = categories.find((c) => c.id === categoryId);
  const existingIds = category.widgets.map((w) => w.id);

  const [selected, setSelected] = useState(existingIds);

  const handleCheckbox = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleConfirm = () => {
    const selectedWidgets = allWidgets.filter((w) => selected.includes(w.id));
    selectedWidgets.forEach((w) => {
      if (!existingIds.includes(w.id)) addWidget(categoryId, w);
    });
    toggleModal();
  };

  if (!modalOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-lg p-6 w-96">
        <h2 className="text-lg font-bold mb-4">Add Widget</h2>

        <div className="space-y-2 max-h-60 overflow-y-auto">
          {allWidgets.map((widget) => (
            <label
              key={widget.id}
              className="flex items-center space-x-2 border p-2 rounded"
            >
              <input
                type="checkbox"
                checked={selected.includes(widget.id)}
                onChange={() => handleCheckbox(widget.id)}
              />
              <span>{widget.title}</span>
            </label>
          ))}
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={toggleModal}
            className="px-4 py-2 bg-gray-200 rounded"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="px-4 py-2 bg-blue-500 text-white rounded"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
