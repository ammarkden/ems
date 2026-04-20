import {
  Table,
  Button,
  Input,
  Space,
  Modal,
  Form,
  Popconfirm,
  message,
  Select,
} from "antd";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import fetchData from "../api/client";
import { UserEmployee } from "../components/UserEmployee";

export default function Employees() {
  // =============================
  //  Auth
  // =============================
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const isAdmin = user.role === "ADMIN";

  // =============================
  //  State
  // =============================
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [form] = Form.useForm();
  const queryClient = useQueryClient();

  // =============================
  //  Queries
  // =============================
  const { data, isLoading } = useQuery({
    queryKey: ["employees", search, page, limit],
    enabled: isAdmin,
    queryFn: () =>
      fetchData({
        endpoint: `employees?search=${search}&page=${page}&limit=${limit}`,
        method: "GET",
      }),
  });

  const { data: deptData } = useQuery({
    queryKey: ["departments"],
    enabled: isAdmin,
    queryFn: () =>
      fetchData({
        endpoint: `departments`,
        method: "GET",
      }),
  });

  // =============================
  //  Data Mapping
  // =============================
  const employees = data?.data?.data ?? data?.data ?? [];
  const total = data?.data?.total ?? 0;

  const departments = deptData?.data || [];

  const departmentOptions = departments.map((d) => ({
    label: d.name,
    value: d.id,
  }));

  // =============================
  //  Mutations
  // =============================
  const createMutation = useMutation({
    mutationFn: (data) =>
      fetchData({ endpoint: `employees`, method: "POST", data }),
    onSuccess: () => {
      message.success("Employee added");
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      setOpen(false);
      form.resetFields();
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data) =>
      fetchData({
        endpoint: `employees/${editing.id}`,
        method: "PATCH",
        data,
      }),
    onSuccess: () => {
      message.success("Employee updated");
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      setOpen(false);
      setEditing(null);
      form.resetFields();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) =>
      fetchData({ endpoint: `employees/${id}`, method: "DELETE" }),
    onSuccess: () => {
      message.success("Employee deleted");
      queryClient.invalidateQueries({ queryKey: ["employees"] });
    },
  });

  // =============================
  //  Access Control
  // =============================
  if (!isAdmin) {
    return <UserEmployee />;
  }

  // =============================
  //  Handlers
  // =============================
  const handleSubmit = (values) => {
    if (editing) updateMutation.mutate(values);
    else createMutation.mutate(values);
  };

  const handleOpenCreate = () => {
    setEditing(null);
    form.resetFields();
    setOpen(true);
  };

  const handleEdit = (record) => {
    setEditing(record);
    form.setFieldsValue({
      ...record,
      departmentId: record?.department?.id,
    });
    setOpen(true);
  };

  // =============================
  //  Table Columns
  // =============================
  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      render: (id: string) => (
        <span className="font-semibold text-gray-700">
          {id?.slice(0, 6)}
        </span>
      ),
    },
    {
      title: "First Name",
      dataIndex: "firstName",
      sorter: (a, b) => a.firstName.localeCompare(b.firstName),
    },
    { title: "Last Name", dataIndex: "lastName" },
    { title: "Email", dataIndex: "email" },
    {
      title: "Department",
      render: (record) => (
        <span className="text-gray-600">
          {record?.department?.name || "-"}
        </span>
      ),
    },
    {
      title: "Salary",
      render: (record) => (
        <span className="text-gray-600">
          {record?.salary ? `${record.salary} SR` : "-"}
        </span>
      ),
    },
    {
      title: "Actions",
      render: (_, record) => (
        <Space>
          <Button type="link" onClick={() => handleEdit(record)}>
            Edit
          </Button>

          <Popconfirm
            title="Delete employee?"
            onConfirm={() => deleteMutation.mutate(record.id)}
          >
            <Button danger type="link">
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  // =============================
  //  UI
  // =============================
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-800">
            Employees
          </h2>

          <Button type="primary" onClick={handleOpenCreate}>
            + Add Employee
          </Button>
        </div>

        {/* Search */}
        <div className="mb-4">
          <Input
            placeholder="Search employees..."
            className="w-64"
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        {/* Table */}
        <Table
          dataSource={employees}
          columns={columns}
          rowKey="id"
          loading={isLoading}
          pagination={{
            current: page,
            pageSize: limit,
            total,
            onChange: (p, l) => {
              setPage(p);
              setLimit(l);
            },
          }}
        />
      </div>

      {/* Modal */}
      <Modal
        title={editing ? "Edit Employee" : "Add Employee"}
        open={open}
        onCancel={() => {
          setOpen(false);
          setEditing(null);
        }}
        onOk={() => form.submit()}
      >
        <Form form={form} onFinish={handleSubmit} layout="vertical">
          <Form.Item name="firstName" label="First Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="lastName" label="Last Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="email" label="Email" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="salary" label="Salary">
            <Input type="number" />
          </Form.Item>

          <Form.Item name="departmentId" label="Department">
            <Select
              options={departmentOptions}
              allowClear
              showSearch
              optionFilterProp="label"
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}