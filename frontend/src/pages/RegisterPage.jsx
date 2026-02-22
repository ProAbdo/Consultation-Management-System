import React from "react";
import { LockOutlined, UserAddOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Card, Form, Input, Typography, notification } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

const AUTH_TOKEN_KEY = "auth_token";

export default function RegisterPage() {
  const [form] = Form.useForm();
  const [loading, setLoading] = React.useState(false);
  const navigate = useNavigate();

  React.useEffect(() => {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    if (token) {
      navigate("/patients", { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      const payload = await registerUser({
        username: values.username,
        password: values.password
      });
      const token = payload?.token;
      if (!token) {
        throw new Error("Token was not returned by the server.");
      }

      localStorage.setItem(AUTH_TOKEN_KEY, token);
      notification.success({
        message: "Account Created",
        description: "Registration successful."
      });
      navigate("/patients", { replace: true });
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
            Create Account
          </Typography.Title>
          <Typography.Text type="secondary">
            Register to access the consultation dashboard.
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
            <Input prefix={<UserOutlined />} placeholder="Choose a username" autoComplete="username" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[
              { required: true, message: "Password is required." },
              { min: 8, message: "Password must be at least 8 characters." }
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Create a password"
              autoComplete="new-password"
            />
          </Form.Item>

          <Form.Item
            name="confirm_password"
            label="Confirm Password"
            dependencies={["password"]}
            rules={[
              { required: true, message: "Please confirm your password." },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error("Passwords do not match."));
                }
              })
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Re-enter your password"
              autoComplete="new-password"
            />
          </Form.Item>

          <Button
            type="primary"
            className="btn-gradient"
            htmlType="submit"
            icon={<UserAddOutlined />}
            loading={loading}
            block
          >
            Register
          </Button>
        </Form>

        <div className="auth-footer">
          <Typography.Text type="secondary">Already have an account?</Typography.Text>
          <Link to="/login">Sign in</Link>
        </div>
      </Card>
    </div>
  );
}
