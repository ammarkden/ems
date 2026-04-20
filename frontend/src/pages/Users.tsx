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

export default function Users() {
  // =============================
  //  State & Form
  // =============================
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(6);

  // =============================
  //  Query Client
  // =============================
  const queryClient = useQueryClient();

  // =============================
  //  Helpers
  // =============================
  const getError = (e, fallback: string) =>
    e?.response?.data?.message || fallback;

  // =============================
  //  Queries - Users
  // =============================
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["users", search, page, limit],
    queryFn: () =>
      fetchData({
        endpoint: `users?search=${search}&page=${page}&limit=${limit}`,
        method: "GET",
      }),
  });

  // =============================
  //  Error Handling
  // =============================
  if (isError) {
    message.error(getError(error, "Failed to load users"));
  }

  // =============================
  //  Queries - Employees
  // =============================
  const { data: employeesData, isLoading: employeesLoading } = useQuery({
    queryKey: ["employees"],
    queryFn: () =>
      fetchData({
        endpoint: "employees?limit=1000",
        method: "GET",
      }),
  });

  // =============================
  //  Data Normalization
  // =============================
  const employeeList = Array.isArray(employeesData?.data?.data)
    ? employeesData.data?.data
    : Array.isArray(employeesData)
    ? employeesData
    : [];

  const employeeOptions = employeeList.map((e) => ({
    label: `${e.firstName} ${e.lastName}`,
    value: e.id,
  }));

  const users = data?.data?.data || [];

  // =============================
  //  Mutations - Create
  // =============================
  const createMutation = useMutation({
    mutationFn: (data) =>
      fetchData({ endpoint: `users`, method: "POST", data }),
    onSuccess: () => {
      message.success("User added");
      queryClient.invalidateQueries({ queryKey: ["users"] });
      setOpen(false);
      form.resetFields();
    },
    onError: (e) =>
      message.error(getError(e, "Failed to add user")),
  });

  // =============================
  //  Mutations - Update
  // =============================
  const updateMutation = useMutation({
    mutationFn: (data) =>
      fetchData({ endpoint: `users/${editing.id}`, method: "PATCH", data }),
    onSuccess: () => {
      message.success("User updated");
      queryClient.invalidateQueries({ queryKey: ["users"] });
      setOpen(false);
      setEditing(null);
      form.resetFields();
    },
    onError: (e) =>
      message.error(getError(e, "Failed to update user")),
  });

  // =============================
  //  Mutations - Delete
  // =============================
  const deleteMutation = useMutation({
    mutationFn: (id: number) =>
      fetchData({ endpoint: `users/${id}`, method: "DELETE" }),
    onSuccess: () => {
      message.success("User deleted");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (e) =>
      message.error(getError(e, "Failed to delete user")),
  });

  // =============================
  //  Handlers
  // =============================
  const handleSubmit = (values) => {
    if (editing) {
      if (!values.password) delete values.password;
      updateMutation.mutate(values);
    } else {
      createMutation.mutate(values);
    }
  };

  // =============================
  //  Table Configuration
  // =============================
  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      render: (id) => (
        <span className="font-semibold text-gray-700">
          {String(id).slice(0, 6)}
        </span>
      ),
    },
    { title: "First Name", dataIndex: "firstName" },
    { title: "Last Name", dataIndex: "lastName" },
    { title: "Email", dataIndex: "email" },
    {
      title: "Role",
      dataIndex: ["role"],
      render: (role: string) => (
        <span className="text-gray-600">{role}</span>
      ),
    },
    {
      title: "Employee",
      render: (record) => (
        <span className="text-gray-600">
          {record?.employee
            ? `${record.employee.firstName} ${record.employee.lastName}`
            : "-"}
        </span>
      ),
    },
    {
      title: "Actions",
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            onClick={() => {
              setEditing(record);
              form.setFieldsValue({
                ...record,
                password: undefined,
                employeeId: record?.employee?.id,
              });
              setOpen(true);
            }}
          >
            Edit
          </Button>

          <Popconfirm
            title="Delete user?"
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

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">

        {/* =============================
            Header
        ============================= */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-800">
            Users
          </h2>

          <Button
            type="primary"
            onClick={() => {
              setEditing(null);
              form.resetFields();
              setOpen(true);
            }}
            className="!rounded-lg"
          >
            + Add User
          </Button>
        </div>

        {/* =============================
            Search
        ============================= */}
        <div className="mb-4">
          <Input
            placeholder="Search users..."
            className="w-64 rounded-lg"
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        {/* =============================
            Users Table
        ============================= */}
        <div className="overflow-hidden rounded-xl border border-gray-100">
          <Table
            dataSource={users}
            columns={columns}
            rowKey="id"
            loading={isLoading}
            pagination={{
              current: page,
              pageSize: limit,
              total: data?.data?.total ?? 0,
              onChange: (newPage, newPageSize) => {
                setPage(newPage);
                setLimit(newPageSize);
              },
            }}
          />
        </div>
      </div>

      {/* =============================
          Modal - Create / Edit User
      ============================= */}
      <Modal
        title={editing ? "Edit User" : "Add User"}
        open={open}
        onCancel={() => {
          setOpen(false);
          setEditing(null);
        }}
        onOk={() => form.submit()}
        confirmLoading={
          createMutation.isPending || updateMutation.isPending
        }
      >
        <Form form={form} onFinish={handleSubmit} layout="vertical">
          <Form.Item
            name="firstName"
            label="First Name"
            rules={[{ required: true }]}
          >
            <Input className="rounded-lg" />
          </Form.Item>

          <Form.Item
            name="lastName"
            label="Last Name"
            rules={[{ required: true }]}
          >
            <Input className="rounded-lg" />
          </Form.Item>

          <Form.Item name="email" label="Email" rules={[{ required: true }]}>
            <Input className="rounded-lg" />
          </Form.Item>

          {!editing && (
            <Form.Item
              name="password"
              label="Password"
              rules={[{ required: true }]}
            >
              <Input.Password className="rounded-lg" />
            </Form.Item>
          )}

          <Form.Item name="role" label="Role" initialValue="USER">
            <select className="w-full p-2 border rounded-lg">
              <option value="USER">USER</option>
              <option value="ADMIN">ADMIN</option>
            </select>
          </Form.Item>

          {/* =============================
              Employee Select
          ============================= */}
          <Form.Item name="employeeId" label="Employee">
            <Select
              placeholder="Select Employee"
              options={employeeOptions}
              loading={employeesLoading}
              allowClear
              showSearch
              optionFilterProp="label"
              className="rounded-lg"
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}