import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid
} from "recharts";

import {
  BarChart3,
  ChevronDown
} from "lucide-react";

const data = [
  { month: "JAN", public: 40, link: 20, org: 35 },
  { month: "FEB", public: 55, link: 30, org: 45 },
  { month: "MAR", public: 35, link: 25, org: 40 },
  { month: "APR", public: 60, link: 40, org: 55 },
  { month: "MAY", public: 75, link: 50, org: 65 },
  { month: "JUN", public: 90, link: 65, org: 80 },
  { month: "JUL", public: 70, link: 45, org: 60 },
  { month: "AUG", public: 50, link: 30, org: 45 },
  { month: "SEP", public: 45, link: 25, org: 35 },
  { month: "OCT", public: 55, link: 35, org: 50 },
  { month: "NOV", public: 80, link: 55, org: 70 },
  { month: "DEC", public: 50, link: 30, org: 40 },
];

export default function FileSharingChart() {

  return (

    <div
      className="
        bg-white
        rounded-xl
        shadow-sm
        w-full

        p-4
        sm:p-5
        md:p-6
      "
    >
      <div
        className="
          flex
          flex-col
          sm:flex-row
          sm:items-center
          sm:justify-between
          gap-4
          mb-4
          md:mb-6
        "
      >
        <div className="flex items-center gap-2">

          <BarChart3
            size={18}
            className="text-gray-500 shrink-0"
          />

          <div>
            <h2 className="font-semibold text-gray-800 text-sm sm:text-base">
              File Sharing
            </h2>

            <p className="text-xs sm:text-sm text-gray-400">
              Keep track of files and how they're shared
            </p>
          </div>

        </div>
        <div className="flex items-center gap-2">

          <button
            className="
              p-2
              rounded-lg
              border
              hover:bg-gray-50
              transition
            "
          >
            <BarChart3 size={16} />
          </button>

          <button
            className="
              flex
              items-center
              gap-1

              px-3 py-2

              border
              rounded-lg

              text-xs
              sm:text-sm

              hover:bg-gray-50
              transition
            "
          >
            Month
            <ChevronDown size={14} />
          </button>

        </div>

      </div>
      <div
        className="
          w-full
          h-55
          sm:h-65
          md:h-75
          lg:h-85
        "
      >

        <ResponsiveContainer width="100%" height="100%">

          <BarChart data={data} barGap={6}>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12 }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12 }}
            />

            <Tooltip
              cursor={{ fill: "transparent" }}
              contentStyle={{
                borderRadius: "8px",
                border: "none",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
              }}
            />

            <Bar
              dataKey="public"
              fill="#2563eb"
              radius={[4, 4, 0, 0]}
            />

            <Bar
              dataKey="link"
              fill="#60a5fa"
              radius={[4, 4, 0, 0]}
            />

            <Bar
              dataKey="org"
              fill="#93c5fd"
              radius={[4, 4, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>
      <div
        className="
          flex
          flex-wrap
          gap-x-6
          gap-y-2
          mt-4

          text-xs
          sm:text-sm

          text-gray-500
        "
      >

        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-700 rounded-sm"></div>
          Public
        </div>

        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-400 rounded-sm"></div>
          Anyone with link
        </div>

        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-200 rounded-sm"></div>
          Within Organisation
        </div>

      </div>

    </div>

  );

}