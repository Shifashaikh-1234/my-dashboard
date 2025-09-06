import PieChartWidget from "./Charts/PieChartWidget";
import BarChartWidget from "./Charts/BarChartWidget";
import useDashboardStore from "../store/useDashboardStore";

export default function Widget({ widget, categoryId }) {
  const removeWidget = useDashboardStore((s) => s.removeWidget);

  return (
    <div className="bg-white shadow-md rounded-xl p-4 relative w-72">
      <button
        onClick={() => removeWidget(categoryId, widget.id)}
        className="absolute top-2 right-2 text-red-500"
      >
        ✖
      </button>
      <h3 className="text-lg font-semibold mb-3">{widget.title}</h3>
      {widget.type === "pie" && <PieChartWidget />}
      {widget.type === "bar" && <BarChartWidget />}
    </div>
  );
}
