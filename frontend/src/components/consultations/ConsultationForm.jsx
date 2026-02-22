import React, { useState } from "react";
import { CheckCircleFilled, FileAddOutlined } from "@ant-design/icons";
import { Button, Form, Input, Modal, Select, notification } from "antd";
import { createConsultation } from "../../services/consultationService";

export default function ConsultationForm({ open, onClose, onSuccess, patients }) {
  const [form] = Form.useForm();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setSubmitting(true);
      await createConsultation({
        patient: values.patient,
        symptoms: values.symptoms,
        diagnosis: values.diagnosis || ""
      });
      notification.success({
        icon: <CheckCircleFilled style={{ color: "#00B894" }} />,
        message: "Consultation Created",
        description: "Consultation has been saved successfully."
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
            <FileAddOutlined />
          </span>
          <span>New Consultation</span>
        </div>
      }
      open={open}
      onCancel={onClose}
      destroyOnClose
      width={700}
      footer={[
        <Button key="cancel" onClick={onClose} ghost>
          Cancel
        </Button>,
        <Button key="submit" type="primary" className="btn-gradient" loading={submitting} onClick={handleSubmit}>
          Create Consultation
        </Button>
      ]}
    >
      <Form form={form} layout="vertical">
        <Form.Item label="Patient" name="patient" rules={[{ required: true, message: "Select a patient." }]}>
          <Select options={patients} placeholder="Select patient" showSearch optionFilterProp="label" />
        </Form.Item>

        <Form.Item
          label="Symptoms"
          name="symptoms"
          rules={[
            { required: true, message: "Symptoms are required." },
            { min: 10, message: "Provide more clinical detail (at least 10 characters)." }
          ]}
        >
          <Input.TextArea rows={4} placeholder="Describe the patient's symptoms..." />
        </Form.Item>

        <Form.Item label="Diagnosis" name="diagnosis">
          <Input.TextArea rows={3} placeholder="Enter diagnosis if available (optional)" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
