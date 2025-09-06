import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const data = [
  { name: "Critical", value: 5 },
  { name: "High", value: 10 },
  { name: "Medium", value: 20 },
  { name: "Low", value: 15 }
];

export default function BarChartWidget() {
  return (
    <BarChart width={250} height={200} data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="value" fill="#3B82F6" />
    </BarChart>
  );
}
