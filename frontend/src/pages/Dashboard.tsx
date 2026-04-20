import { Table, Skeleton } from "antd";
import { useQuery } from "@tanstack/react-query";
import fetchData from "../api/client";
import dayjs from "dayjs";
import { UserDashboard } from "../components/UserDashboard";

export default function Dashboard() {
  // =============================
  //  User Context
  // =============================
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // =============================
  //  Queries
  // =============================
  const { data, isLoading } = useQuery({
    queryKey: ["dashboard"],
    queryFn: () =>
      fetchData({
        endpoint: "dashboard",
        method: "GET",
      }),
  });

  // =============================
  //  Data Mapping
  // =============================
  const stats = data?.data?.stats;
  const me = data?.data?.me;

  // =============================
  //  Access Control
  // =============================
  // USER VIEW
  if (user.role !== "ADMIN") {
    return <UserDashboard data={me} isLoading={isLoading} />;
  }

  // =============================
  //  Table Configuration
  // =============================
  const columns = [
    {
      title: "Name",
      render: (_, r) => `${r.firstName} ${r.lastName}`,
    },
    {
      title: "Email",
      dataIndex: "email",
    },
    {
      title: "Department",
      render: (_, r) => r.department?.name || "-",
    },
    {
      title: "Joined",
      render: (_, r) =>
        r.createdAt ? dayjs(r.createdAt).format("YYYY-MM-DD") : "-",
    },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">

        {/* =============================
            Header
        ============================= */}
        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          Dashboard
        </h2>

        {/* =============================
            Stats Section
        ============================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
            <p className="text-sm text-gray-500 mb-1">Employees</p>
            {isLoading ? (
              <Skeleton active paragraph={false} />
            ) : (
              <p className="text-2xl font-semibold text-gray-800">
                {stats?.employees ?? 0}
              </p>
            )}
          </div>

          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
            <p className="text-sm text-gray-500 mb-1">Departments</p>
            {isLoading ? (
              <Skeleton active paragraph={false} />
            ) : (
              <p className="text-2xl font-semibold text-gray-800">
                {stats?.departments ?? 0}
              </p>
            )}
          </div>

          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
            <p className="text-sm text-gray-500 mb-1">Recent Hires</p>
            {isLoading ? (
              <Skeleton active paragraph={false} />
            ) : (
              <p className="text-2xl font-semibold text-gray-800">
                {stats?.recentHires ?? 0}
              </p>
            )}
          </div>

        </div>

        {/* =============================
            Recent Employees Table
        ============================= */}
        <div className="rounded-xl border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800">
              Recent Employees
            </h3>
          </div>

          <Table
            dataSource={
              Array.isArray(data?.data?.recentEmployees)
                ? data.data.recentEmployees
                : []
            }
            columns={columns}
            rowKey="id"
            loading={isLoading}
            pagination={false}
          />
        </div>

      </div>
    </div>
  );
}