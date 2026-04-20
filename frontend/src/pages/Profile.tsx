import {
  Avatar,
  Button,
  Form,
  Input,
  message,
} from "antd";
import { UserOutlined } from "@ant-design/icons";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import fetchData from "../api/client";

export default function Profile() {
  // =============================
  //  State & Form
  // =============================
  const [editing, setEditing] = useState(false);
  const [form] = Form.useForm();

  const queryClient = useQueryClient();

  // =============================
  //  Queries
  // =============================
  const { data, isLoading } = useQuery({
    queryKey: ["profile"],
    queryFn: () =>
      fetchData({ endpoint: `users/me`, method: "GET" }),
  });

  // =============================
  //  Mutations
  // =============================
  const updateMutation = useMutation({
    mutationFn: (values) =>
      fetchData({ endpoint: "users/me", method: "PATCH", data: values }),
    onSuccess: () => {
      message.success("Profile updated");
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      setEditing(false);
    },
  });

  // =============================
  //  Data Mapping
  // =============================
  const user = data?.data;

  // =============================
  //  Handlers
  // =============================
  const onFinish = (values) => {
    updateMutation.mutate(values);
  };

  // =============================
  //  Loading State
  // =============================
  if (isLoading) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 bg-gray-50 flex justify-center">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-gray-100 p-6">

        {/* =============================
            Header
        ============================= */}
        <div className="text-center mb-6">
          <Avatar size={80} icon={<UserOutlined />} />
          <h2 className="text-lg font-semibold text-gray-800 mt-3">
            {user?.firstName} {user?.lastName}
          </h2>
          <p className="text-sm text-gray-500">{user?.role}</p>
        </div>

        {/* =============================
            View Mode
        ============================= */}
        {!editing && (
          <div className="space-y-3">
            <p className="text-sm text-gray-700">
              <span className="font-medium">First Name:</span>{" "}
              {user?.firstName}
            </p>

            <p className="text-sm text-gray-700">
              <span className="font-medium">Last Name:</span>{" "}
              {user?.lastName}
            </p>

            <p className="text-sm text-gray-700">
              <span className="font-medium">Email:</span>{" "}
              {user?.email}
            </p>

            <Button
              type="primary"
              className="w-full !rounded-lg mt-4"
              onClick={() => {
                form.setFieldsValue(user);
                setEditing(true);
              }}
            >
              Edit Profile
            </Button>
          </div>
        )}

        {/* =============================
            Edit Mode
        ============================= */}
        {editing && (
          <Form form={form} layout="vertical" onFinish={onFinish}>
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

            <Form.Item
              name="email"
              label="Email"
              rules={[{ required: true }]}
            >
              <Input className="rounded-lg" />
            </Form.Item>

            <div className="flex justify-between mt-4">
              <Button
                onClick={() => setEditing(false)}
                className="rounded-lg"
              >
                Cancel
              </Button>

              <Button
                type="primary"
                htmlType="submit"
                loading={updateMutation.isPending}
                className="!rounded-lg"
              >
                Save
              </Button>
            </div>
          </Form>
        )}
      </div>
    </div>
  );
}