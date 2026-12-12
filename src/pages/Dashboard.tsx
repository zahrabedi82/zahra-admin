
import { useEffect, useState } from "react";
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

type OrderStatus = "Pending" | "Processing" | "Completed" | "Cancelled";

type DashboardOrder = {
  id: number;
  orderNumber: string;
  customer: string;
  amount: number;
  date: string;
  status: OrderStatus;
};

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

const getRecentOrders = (): DashboardOrder[] => {
  try {
    const savedOrders = localStorage.getItem("orders");

    if (!savedOrders) return [];

    const parsedOrders: unknown = JSON.parse(savedOrders);

    if (!Array.isArray(parsedOrders)) return [];

    return (parsedOrders as DashboardOrder[])
      .filter(
        (order) =>
          order &&
          typeof order.id === "number" &&
          typeof order.orderNumber === "string" &&
          typeof order.customer === "string" &&
          typeof order.amount === "number" &&
          typeof order.date === "string" &&
          ["Pending", "Processing", "Completed", "Cancelled"].includes(
            order.status,
          ),
      )
      .sort(
        (a, b) =>
          new Date(b.date).getTime() - new Date(a.date).getTime(),
      )
      .slice(0, 5);
  } catch {
    return [];
  }
};

const getStatusStyle = (status: OrderStatus) => {
  switch (status) {
    case "Completed":
      return "bg-green-100 text-green-700";
    case "Processing":
      return "bg-blue-100 text-blue-700";
    case "Pending":
      return "bg-yellow-100 text-yellow-700";
    case "Cancelled":
      return "bg-red-100 text-red-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

const Dashboard = () => {
  const [recentOrders, setRecentOrders] = useState<DashboardOrder[]>(
    getRecentOrders,
  );

  useEffect(() => {
    const updateOrders = () => {
      setRecentOrders(getRecentOrders());
    };

    window.addEventListener("focus", updateOrders);

    return () => {
      window.removeEventListener("focus", updateOrders);
    };
  }, []);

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
        <StatCard title="Users" value="8,420" icon={<MdPeople />} />
        <StatCard title="Products" value="245" icon={<MdInventory />} />
        <StatCard title="Orders" value="120" icon={<MdShoppingCart />} />
        <StatCard title="Revenue" value="$24,500" icon={<MdAttachMoney />} />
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
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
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

      {/* Recent Orders */}
      <div className="mt-6 overflow-hidden rounded-xl bg-white shadow-sm sm:mt-8">
        <div className="flex items-center justify-between gap-3 p-4 sm:p-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Recent Orders
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Latest customer orders
            </p>
          </div>

          <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-600">
            {recentOrders.length} Orders
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-6 py-4 font-medium">Order ID</th>
                <th className="px-6 py-4 font-medium">Customer</th>
                <th className="px-6 py-4 font-medium">Amount</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              {recentOrders.length > 0 ? (
                recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-slate-100 transition hover:bg-slate-50"
                  >
                    <td className="whitespace-nowrap px-6 py-4 font-semibold text-blue-600">
                      {order.orderNumber}
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-800">
                      {order.customer}
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-700">
                      ${order.amount.toLocaleString("en-US")}
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 text-slate-500">
                      {new Date(`${order.date}T00:00:00`).toLocaleDateString(
                        "en-US",
                        {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        },
                      )}
                    </td>

                    <td className="whitespace-nowrap px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                          order.status,
                        )}`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-10 text-center text-slate-500"
                  >
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
