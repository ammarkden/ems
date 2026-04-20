import { Form, Input, Button, message } from "antd";
import fetchData from "../api/client";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useMutation } from "@tanstack/react-query";

export default function Login() {
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (token) navigate("/dashboard");
  }, [navigate, token]);

  // =============================
  // Login
  // =============================
  const loginMutation = useMutation({
    mutationFn: (values: { email: string; password: string }) =>
      fetchData({
        method: "POST",
        endpoint: "auth/login",
        data: values,
      }),

    onSuccess: (res) => {
      const token = res?.data?.token;
      const user = res?.data;

      if (!token) {
        message.error("Login failed");
        return;
      }

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      message.success("Logged in successfully");
      navigate("/dashboard");
    },

    onError: () => {
      message.error("Invalid email or password");
    },
  });


  const onFinish = (values: { email: string; password: string }) => {
    loginMutation.mutate(values);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 text-gray-900">
      <div className="w-full max-w-sm border border-gray-200 rounded-xl p-6">
        
        {/* Logo */}
        <div className="flex justify-center mb-5">
          <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold text-sm">
            EMS
          </div>
        </div>

        {/* Title */}
        <h2 className="text-lg font-semibold text-center mb-1">
          Welcome back
        </h2>
        <p className="text-center text-gray-500 text-sm mb-6">
          Sign in to continue
        </p>

        {/* Form */}
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          validateTrigger="onBlur"
        >
          <Form.Item
            name="email"
            label={<span className="text-sm">Email</span>}
            rules={[
              { required: true, message: "Email is required" },
              { type: "email", message: "Enter a valid email" },
              { min: 5, message: "Email is too short" },
            ]}
          >
            <Input
              size="large"
              placeholder="Enter your email"
              className="!rounded-lg"
            />
          </Form.Item>

          <Form.Item
            name="password"
            label={<span className="text-sm">Password</span>}
            rules={[
              { required: true, message: "Password is required" },
              { min: 6, message: "Password must be at least 6 characters" },
              { max: 50, message: "Password is too long" },
            ]}
          >
            <Input.Password
              size="large"
              placeholder="Enter your password"
              className="!rounded-lg"
            />
          </Form.Item>

          <div className="flex justify-center mt-4">
            <Button
              type="primary"
              htmlType="submit"
              loading={loginMutation.isPending}
              className="!px-8 !h-10 !rounded-lg !bg-blue-600 hover:!bg-blue-700"
            >
              Sign in
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
}