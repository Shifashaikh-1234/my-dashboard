import { PieChart, Pie, Cell, Legend, Tooltip } from "recharts";

const data = [
  { name: "Failed", value: 200 },
  { name: "Warning", value: 150 },
  { name: "Passed", value: 600 }
];

const COLORS = ["#EF4444", "#F59E0B", "#10B981"];

export default function PieChartWidget() {
  return (
    <PieChart width={200} height={200}>
      <Pie
        data={data}
        dataKey="value"
        outerRadius={80}
        fill="#8884d8"
        label
      >
        {data.map((entry, index) => (
          <Cell key={index} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip />
      <Legend />
    </PieChart>
  );
}
