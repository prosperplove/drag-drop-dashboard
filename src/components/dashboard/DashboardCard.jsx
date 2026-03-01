import {Users,Folder,Database,Upload,Layers,ArrowUpRight,ArrowDownRight} from "lucide-react";
import {LineChart,Line,ResponsiveContainer} from "recharts";

const iconMap = {
  users: Users,
  groups: Folder,
  storage: Database,
  uploads: Upload,
  departments: Layers,
};

const chartData = [10, 20, 15, 30, 25, 40, 35];

export default function DashboardCard({
  id,
  title,
  value,
  change
}) {

  const isPositive = change.includes("+");

  const Icon = iconMap[id];

  return (

    <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition w-full">
      <div className="flex justify-between items-start">

        <div>

          <p className="text-gray-500 text-sm">
            {title}
          </p>

          <h2 className="text-2xl font-bold mt-1 text-gray-800">
            {value}
          </h2>

        </div>

        <div className={`
          w-10 h-10 flex items-center justify-center rounded-lg
          ${isPositive ? "bg-green-100" : "bg-red-100"}
        `}>

          {Icon && (
            <Icon
              size={20}
              className={
                isPositive
                  ? "text-green-600"
                  : "text-red-600"
              }
            />
          )}

        </div>

      </div>
      <div className="h-16 mt-4">

        <ResponsiveContainer width="100%" height="100%">

          <LineChart
            data={chartData.map((value, i) => ({
              value,
              name: i
            }))}
          >

            <Line
              type="monotone"
              dataKey="value"
              stroke={isPositive ? "#16a34a" : "#dc2626"}
              strokeWidth={2}
              dot={false}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

      <div className="flex items-center gap-1 mt-3">

        {isPositive ? (
          <ArrowUpRight
            size={16}
            className="text-green-500"
          />
        ) : (
          <ArrowDownRight
            size={16}
            className="text-red-500"
          />
        )}

        <p className={`
          text-sm font-medium
          ${isPositive ? "text-green-500" : "text-red-500"}
        `}>
          {change}
        </p>

        <span className="text-gray-400 text-sm">
          vs last month
        </span>

      </div>

    </div>

  );

}