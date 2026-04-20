import { Card, Skeleton, Descriptions, Tag } from "antd";
import fetchData from "../api/client";
import { useQuery } from "@tanstack/react-query";

export function UserDepartment() {
  // =============================
  //  Queries
  // =============================
  const { data, isLoading } = useQuery({
    queryKey: ["departments/me"],
    queryFn: () =>
      fetchData({
        endpoint: `departments/me`,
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
  const departmentData = data?.data;

  // =============================
  //  Empty State
  // =============================
  if (!departmentData) {
    return <div>No department found</div>;
  }

  return (
    <Card title="My Employee Info" style={{ maxWidth: 600 }}>
      
      {/* =============================
          Department Details
      ============================= */}
      <Descriptions column={1} bordered size="middle">

        {/* Employee ID */}
        <Descriptions.Item label="Employee ID">
          <Tag color="blue">#{departmentData.id}</Tag>
        </Descriptions.Item>

        {/* Department Name */}
        <Descriptions.Item label="Department">
          {departmentData.name || "Not Linked Yet"}
        </Descriptions.Item>

      </Descriptions>
    </Card>
  );
}