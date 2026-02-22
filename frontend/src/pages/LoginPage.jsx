import React from "react";
import { LockOutlined, LoginOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Card, Form, Input, Typography, notification } from "antd";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { requestAuthToken } from "../services/authService";

const AUTH_TOKEN_KEY = "auth_token";

export default function LoginPage() {
  const [form] = Form.useForm();
  const [loading, setLoading] = React.useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  React.useEffect(() => {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    if (token) {
      navigate("/patients", { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      const payload = await requestAuthToken(values);
      const token = payload?.token;
      if (!token) {
        throw new Error("Token was not returned by the server.");
      }

      localStorage.setItem(AUTH_TOKEN_KEY, token);
      notification.success({
        message: "Signed In",
        description: "Authentication successful."
      });

      const fallbackPath = "/patients";
      const redirectPath = location.state?.from?.pathname || fallbackPath;
      navigate(redirectPath, { replace: true });
    } catch (error) {
      // Error notification is shown by the axios interceptor.
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <Card className="auth-card">
        <div className="auth-header">
          <Typography.Title level={3} style={{ marginBottom: 4 }}>
            Sign In
          </Typography.Title>
          <Typography.Text type="secondary">
            Enter your account credentials to continue.
          </Typography.Text>
        </div>

        <Form
          form={form}
          layout="vertical"
          requiredMark={false}
          onFinish={handleSubmit}
          size="large"
        >
          <Form.Item
            name="username"
            label="Username"
            rules={[{ required: true, message: "Username is required." }]}
          >
            <Input prefix={<UserOutlined />} placeholder="Enter username" autoComplete="username" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true, message: "Password is required." }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Enter password"
              autoComplete="current-password"
            />
          </Form.Item>

          <Button
            type="primary"
            className="btn-gradient"
            htmlType="submit"
            icon={<LoginOutlined />}
            loading={loading}
            block
          >
            Sign In
          </Button>
        </Form>

        <div className="auth-footer">
          <Typography.Text type="secondary">Do not have an account?</Typography.Text>
          <Link to="/register">Create one</Link>
        </div>
      </Card>
    </div>
  );
}
