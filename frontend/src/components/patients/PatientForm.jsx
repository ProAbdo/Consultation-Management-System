import React, { useState } from "react";
import { CheckCircleFilled, MailOutlined, UserAddOutlined, UserOutlined } from "@ant-design/icons";
import { Button, DatePicker, Form, Input, Modal, notification } from "antd";
import dayjs from "dayjs";
import { createPatient } from "../../services/patientService";

export default function PatientForm({ open, onClose, onSuccess }) {
  const [form] = Form.useForm();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setSubmitting(true);
      await createPatient({
        full_name: values.full_name,
        email: values.email,
        date_of_birth: values.date_of_birth.format("YYYY-MM-DD")
      });
      notification.success({
        icon: <CheckCircleFilled style={{ color: "#00B894" }} />,
        message: "Patient Created",
        description: "The patient profile has been created successfully."
      });
      form.resetFields();
      onSuccess();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      centered
      title={
        <div className="modal-title-wrap">
          <span className="modal-icon-circle">
            <UserAddOutlined />
          </span>
          <span>New Patient</span>
        </div>
      }
      open={open}
      onCancel={onClose}
      width={560}
      footer={[
        <Button key="cancel" onClick={onClose} ghost>
          Cancel
        </Button>,
        <Button key="submit" type="primary" className="btn-gradient" loading={submitting} onClick={handleSubmit}>
          Create Patient
        </Button>
      ]}
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Form.Item
          label="Full Name"
          name="full_name"
          rules={[
            { required: true, message: "Full name is required." },
            { min: 3, message: "Full name must be at least 3 characters." }
          ]}
        >
          <Input prefix={<UserOutlined />} placeholder="Enter full name" />
        </Form.Item>

        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: "Email is required." },
            { type: "email", message: "Enter a valid email address." }
          ]}
        >
          <Input prefix={<MailOutlined />} placeholder="Enter email" />
        </Form.Item>

        <Form.Item
          label="Date of Birth"
          name="date_of_birth"
          rules={[{ required: true, message: "Date of birth is required." }]}
        >
          <DatePicker
            style={{ width: "100%" }}
            disabledDate={(current) => current && current > dayjs().endOf("day")}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
}
