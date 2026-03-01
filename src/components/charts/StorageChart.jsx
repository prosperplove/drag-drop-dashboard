import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const storageData = [
  { name: "Files", value: 20, color: "#3b82f6" },       
  { name: "Folders", value: 10, color: "#6366f1" },    
  { name: "Videos", value: 15, color: "#f59e0b" },     
  { name: "Images", value: 10, color: "#10b981" },      
  { name: "Apps", value: 8, color: "#f43f5e" },         
  { name: "Audio", value: 7, color: "#8b5cf6" },        
  { name: "Available", value: 5, color: "#d1d5db" },
];

export default function StorageChart({ data = storageData }) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const usedPercentage = Math.round((total / 100) * 100); 

  return (
    <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-sm mx-auto sm:max-w-md md:max-w-lg">
      <h2 className="font-semibold text-lg mb-4 text-gray-800">Storage Usage</h2>

      <div className="relative w-full h-56 sm:h-64 md:h-72 flex justify-center items-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius="60%"
              outerRadius="80%"
              dataKey="value"
              startAngle={90}
              endAngle={-270}
              paddingAngle={2}
              labelLine={false}
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value, name) => [`${value} GB`, name]}
              contentStyle={{ backgroundColor: "#fff", borderRadius: "8px", border: "1px solid #e5e7eb" }}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="absolute text-center">
          <p className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
            {usedPercentage}%
          </p>
          <p className="text-xs sm:text-sm md:text-base text-gray-500">Used</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
        {data.map((entry) => (
          <div key={entry.name} className="flex items-center space-x-2">
            <span
              className="w-3 h-3 sm:w-4 sm:h-4 rounded-full"
              style={{ backgroundColor: entry.color }}
            ></span>
            <span className="text-gray-600 text-sm sm:text-base">{entry.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}