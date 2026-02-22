import React from "react";
import {
  FileTextOutlined,
  LogoutOutlined,
  MedicineBoxOutlined,
  MenuOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { Button, Layout, Menu } from "antd";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

const { Sider, Content } = Layout;

const menuItems = [
  { key: "/patients", icon: <TeamOutlined />, label: "Patients" },
  { key: "/consultations", icon: <FileTextOutlined />, label: "Consultations" },
];

export default function AppLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);
  const selectedKey =
    menuItems.find((item) => location.pathname.startsWith(item.key))?.key ||
    "/patients";

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    navigate("/login", { replace: true });
  };

  return (
    <Layout className="app-shell">
      <Sider
        width={240}
        breakpoint="lg"
        theme="dark"
        trigger={null}
        collapsed={collapsed}
        collapsedWidth={0}
        onBreakpoint={(broken) => {
          setIsMobile(broken);
          setCollapsed(broken);
        }}
        className="app-sider"
      >
        <div className="sider-brand">
          <span className="sider-brand-icon">
            <MedicineBoxOutlined />
          </span>
          <span>Consultation Management System</span>
        </div>
        <Menu
          theme="dark"
          className="sidebar-menu"
          mode="inline"
          selectedKeys={[selectedKey]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
        />
        <div className="sider-footer">
          <Button
            type="text"
            icon={<LogoutOutlined />}
            className="sider-logout-btn"
            onClick={handleLogout}
          >
            Logout
          </Button>
          <div className="sider-version">v1.0.0</div>
        </div>
      </Sider>
      <Layout className="app-main" style={{ marginLeft: isMobile ? 0 : 240 }}>
        <Content className="app-content">
          {isMobile ? (
            <Button
              className="mobile-menu-toggle"
              icon={<MenuOutlined />}
              onClick={() => setCollapsed((prev) => !prev)}
            >
              Menu
            </Button>
          ) : null}
          <div className="content-inner">
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}
