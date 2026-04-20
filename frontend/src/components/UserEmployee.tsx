import { Card, Skeleton, Descriptions, Tag } from "antd";
import fetchData from "../api/client";
import { useQuery } from "@tanstack/react-query";
import dayjs from "dayjs";

export function UserEmployee() {
  // =============================
  //  Queries
  // =============================
  const { data, isLoading } = useQuery({
    queryKey: ["employees/me"],
    queryFn: () =>
      fetchData({
        endpoint: `employees/me`,
        method: "GET",
      }),
  });

  // =============================
  //  Loading State
  // =============================
  if (isLoading) return <Skeleton active />;

  // =============================
  //  Data Mapping
  // =============================
  const employeeData = data?.data;

  // =============================
  //  Empty State
  // =============================
  if (!employeeData) {
    return <div>No employee found</div>;
  }

  return (
    <Card title="My Employee Info" style={{ maxWidth: 600 }}>
      
      {/* =============================
          Employee Details
      ============================= */}
      <Descriptions column={1} bordered size="middle">

        {/* Employee ID */}
        <Descriptions.Item label="Employee ID">
          <Tag color="blue">#{employeeData.id}</Tag>
        </Descriptions.Item>

        {/* Department */}
        <Descriptions.Item label="Department">
          {employeeData?.department?.name || "Not Linked Yet"}
        </Descriptions.Item>

        {/* Name */}
        <Descriptions.Item label="Name">
          {employeeData.firstName} {employeeData.lastName}
        </Descriptions.Item>

        {/* Email */}
        <Descriptions.Item label="Email">
          {employeeData.email}
        </Descriptions.Item>

        {/* Salary */}
        <Descriptions.Item label="Salary">
          {employeeData.salary
            ? `${employeeData.salary.toLocaleString()} SR`
            : "-"}
        </Descriptions.Item>

        {/* Hire Date */}
        <Descriptions.Item label="Hire Date">
          {employeeData.hireDate
            ? dayjs(employeeData.hireDate).format("DD MMM YYYY")
            : "-"}
        </Descriptions.Item>

      </Descriptions>
    </Card>
  );
}