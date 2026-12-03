
import {
  MdPeople,
  MdInventory,
  MdShoppingCart,
  MdAttachMoney,
} from "react-icons/md";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import StatCard from "../components/dashboard/StatCard";

const monthlyRevenue = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 14500 },
  { month: "Mar", revenue: 13200 },
  { month: "Apr", revenue: 18000 },
  { month: "May", revenue: 21000 },
  { month: "Jun", revenue: 24500 },
  { month: "Jul", revenue: 22500 },
  { month: "Aug", revenue: 28000 },
  { month: "Sep", revenue: 26000 },
  { month: "Oct", revenue: 31000 },
  { month: "Nov", revenue: 29500 },
  { month: "Dec", revenue: 35000 },
];

const Dashboard = () => {
  return (
    <div className="w-full">
      {/* Page Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
          Dashboard
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Welcome back! Here's an overview of your dashboard.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 sm:gap-6">
        <StatCard
          title="Users"
          value="8,420"
          icon={<MdPeople />}
        />

        <StatCard
          title="Products"
          value="245"
          icon={<MdInventory />}
        />

        <StatCard
          title="Orders"
          value="120"
          icon={<MdShoppingCart />}
        />

        <StatCard
          title="Revenue"
          value="$24,500"
          icon={<MdAttachMoney />}
        />
      </div>

      {/* Monthly Revenue Chart */}
      <div className="mt-6 rounded-xl bg-white p-4 shadow-sm sm:mt-8 sm:p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-800">
            Monthly Revenue
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Revenue overview throughout the year.
          </p>
        </div>

        <div className="h-72 w-full sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={monthlyRevenue}
              margin={{
                top: 10,
                right: 10,
                left: 0,
                bottom: 0,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#e5e7eb"
              />

              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#64748b", fontSize: 12 }}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#64748b", fontSize: 12 }}
                tickFormatter={(value) => `$${value / 1000}k`}
                width={45}
              />

              <Tooltip
                formatter={(value) => [
                  `$${Number(value).toLocaleString("en-US")}`,
                  "Revenue",
                ]}
                contentStyle={{
                  borderRadius: "8px",
                  border: "1px solid #e5e7eb",
                }}
              />

              <Bar
                dataKey="revenue"
                name="Revenue"
                fill="#2563eb"
                radius={[6, 6, 0, 0]}
                maxBarSize={45}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
