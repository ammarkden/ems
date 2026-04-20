import {
  Table,
  Button,
  Input,
  Space,
  Modal,
  Form,
  Popconfirm,
  message,
  Tag,
  Select,
} from "antd";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import fetchData from "../api/client";
import { UserDepartment } from "../components/UserDepartment";

export default function Departments() {

  // =============================
  //  Auth
  // =============================
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const isAdmin = user.role === "ADMIN";

  // =============================
  //  State
  // =============================
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [expandedRows, setExpandedRows] = useState<Record<number, boolean>>({});

  const [form] = Form.useForm();
  const queryClient = useQueryClient();

  // =============================
  //  Effects
  // =============================
  useEffect(() => {
    const timeout = setTimeout(() => {
      setSearch(searchInput);
    }, 400);

    return () => clearTimeout(timeout);
  }, [searchInput]);

  // =============================
  //  Queries
  // =============================
  const { data, isLoading } = useQuery({
    queryKey: ["departments", search],
    enabled: isAdmin,
    queryFn: async () => {
      const res = await fetchData({
        endpoint: `departments?search=${search}`,
        method: "GET",
      });
      return res.data;
    },
  });

  const { data: employeesData, isLoading: employeesLoading } = useQuery({
    queryKey: ["employees/departments"],
    enabled: isAdmin,
    queryFn: async () => {
      const res = await fetchData({
        endpoint: "employees?limit=1000",
        method: "GET",
      });
      return res.data;
    },
  });

  // =============================
  //  Mutations
  // =============================
  const createMutation = useMutation({
    mutationFn: (data) =>
      fetchData({ endpoint: "departments", method: "POST", data }),
    onSuccess: () => {
      message.success("Department added");
      queryClient.invalidateQueries({ queryKey: ["departments"] });
      handleClose();
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data) =>
      fetchData({
        endpoint: `departments/${editing.id}`,
        method: "PATCH",
        data,
      }),
    onSuccess: () => {
      message.success("Department updated");
      queryClient.invalidateQueries({ queryKey: ["departments"] });
      handleClose();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) =>
      fetchData({ endpoint: `departments/${id}`, method: "DELETE" }),
    onSuccess: () => {
      message.success("Department deleted");
      queryClient.invalidateQueries({ queryKey: ["departments"] });
    },
  });

  // =============================
  //  Access Control
  // =============================
  if (!isAdmin) {
    return <UserDepartment />;
  }

  // =============================
  //  Handlers
  // =============================
  const handleClose = () => {
    setOpen(false);
    setEditing(null);
    form.resetFields();
  };

  const handleSubmit = (values) => {
    if (editing) {
      updateMutation.mutate(values);
    } else {
      createMutation.mutate(values);
    }
  };

  const handleEdit = (record) => {
    setEditing(record);
    form.setFieldsValue({
      name: record.name,
      employeeIds: record.employees?.map((e) => e.id),
    });
    setOpen(true);
  };

  // =============================
  //  Helpers
  // =============================
  const renderEmployees = (employees = [], recordId: number) => {
    if (!employees.length) {
      return <span style={{ color: "#999" }}>—</span>;
    }

    const isExpanded = expandedRows[recordId];
    const max = 3;

    const visible = isExpanded ? employees : employees.slice(0, max);
    const remaining = employees.length - max;

    return (
      <div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 6,
            maxHeight: isExpanded ? 200 : 32,
            overflow: "hidden",
          }}
        >
          {visible.map((e) => (
            <Tag key={e.id}>
              {e.firstName} {e.lastName}
            </Tag>
          ))}
        </div>

        {employees.length > max && (
          <Button
            type="link"
            size="small"
            style={{ padding: 0, marginTop: 2 }}
            onClick={() =>
              setExpandedRows((prev) => ({
                ...prev,
                [recordId]: !prev[recordId],
              }))
            }
          >
            {isExpanded ? "Hide" : `${remaining} more`}
          </Button>
        )}
      </div>
    );
  };

  // =============================
  //  Table Columns
  // =============================
  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      render: (id: string) => (
        <span style={{ fontWeight: 600 }}>{id.slice(0, 6)}</span>
      ),
    },
    {
      title: "Department",
      dataIndex: "name",
      render: (name: string) => (
        <span style={{ fontWeight: 600 }}>{name}</span>
      ),
    },
    {
      title: "Employees",
      render: (_, record) =>
        renderEmployees(record.employees, record.id),
    },
    {
      title: "Actions",
      render: (_, record) => (
        <Space>
          <Button type="link" onClick={() => handleEdit(record)}>
            Edit
          </Button>

          <Popconfirm
            title="Delete department?"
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

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-800">
            Departments
          </h2>

          <Button type="primary" onClick={() => setOpen(true)}>
            Add Department
          </Button>
        </div>

        <div className="mb-4">
          <Input
            placeholder="Search departments..."
            allowClear
            className="w-64"
            onChange={(e) => setSearchInput(e.target.value)}
          />
        </div>

        <Table
          dataSource={data || []}
          columns={columns}
          rowKey="id"
          loading={isLoading || employeesLoading}
        />
      </div>

      <Modal
        title={editing ? "Edit Department" : "Add Department"}
        open={open}
        onCancel={handleClose}
        onOk={() => form.submit()}
      >
        <Form form={form} onFinish={handleSubmit} layout="vertical">
          <Form.Item
            name="name"
            label="Department Name"
            rules={[{ required: true }]}
          >
            <Input placeholder="e.g. Engineering" />
          </Form.Item>

          <Form.Item name="employeeIds" label="Employees">
            <Select
              mode="multiple"
              placeholder="Assign employees"
              loading={employeesLoading}
              options={
                employeesData?.data?.map((e) => ({
                  label: `${e.firstName} ${e.lastName}`,
                  value: e.id,
                })) || []
              }
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}