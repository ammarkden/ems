import { Layout, Menu, Avatar, Dropdown, Space } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { useNavigate, Outlet, useLocation } from "react-router-dom";

const { Sider, Header, Content } = Layout;

export default function MainLayout() {
  // =============================
  //  Navigation
  // =============================
  const navigate = useNavigate();
  const location = useLocation();

  // =============================
  //  User Context
  // =============================
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // =============================
  //  User Menu (Header Dropdown)
  // =============================
  const userMenu = {
    items: [
      {
        key: "profile",
        label: "Profile",
        onClick: () => navigate("/profile"),
      },
      {
        key: "logout",
        label: "Logout",
        onClick: () => {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
        },
      },
    ],
  };

  // =============================
  //  Sidebar Menu Items
  // =============================
  const menuItems = [
    { key: "/dashboard", label: "Dashboard" },
    ...(user.role === "ADMIN" || user.role === "USER"
      ? [{ key: "/departments", label: "Departments" }]
      : []),
    { key: "/employees", label: "Employees" },
    ...(user.role === "ADMIN"
      ? [{ key: "/users", label: "Users" }]
      : []),
  ];

  return (
    <Layout className="min-h-screen bg-gray-100">
      
      {/* =============================
          Sidebar
      ============================= */}
      <Sider
        width={240}
        className="!bg-white border-r border-gray-200 shadow-sm"
      >
        {/* Logo / App Name */}
        <div className="h-16 flex items-center px-6 text-lg font-semibold text-blue-600">
          EMS
        </div>

        {/* Navigation Menu */}
        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          onClick={(e) => navigate(e.key)}
          items={menuItems}
          className="border-none px-2 pt-2
            [&_.ant-menu-item]:rounded-lg
            [&_.ant-menu-item]:mx-2
            [&_.ant-menu-item-selected]:!bg-blue-50
            [&_.ant-menu-item-selected]:!text-blue-600"
        />
      </Sider>

      <Layout>
        
        {/* =============================
            Header
        ============================= */}
        <Header className="!bg-white flex items-center justify-between px-6 h-16 border-b border-gray-200 shadow-sm">
          
          {/* Page Title */}
          <h3 className="text-base font-medium text-gray-700">
            Employee Management System
          </h3>

          {/* User Dropdown */}
          <Dropdown menu={userMenu}>
            <Space className="cursor-pointer">
              <Avatar
                icon={<UserOutlined />}
                className="bg-blue-500"
              />
              <span className="text-sm text-gray-700 hidden sm:block">
                {user?.firstName || "User"}
              </span>
            </Space>
          </Dropdown>
        </Header>

        {/* =============================
            Content
        ============================= */}
        <Content className="p-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 min-h-[80vh]">
            <Outlet />
          </div>
        </Content>

      </Layout>
    </Layout>
  );
}