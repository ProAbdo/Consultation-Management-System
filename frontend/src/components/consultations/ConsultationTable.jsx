import React, { useEffect, useState } from "react";
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  EyeOutlined,
  PlusOutlined,
  RobotOutlined
} from "@ant-design/icons";
import dayjs from "dayjs";
import { Button, Empty, Skeleton, Space, Table, Tag, Tooltip, Typography, notification } from "antd";
import { generateSummary, getConsultations } from "../../services/consultationService";
import AISummaryModal from "./AISummaryModal";

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

export default function ConsultationTable({
  filters,
  refreshToken,
  onDataChanged,
  onMetaChange,
  onAddConsultation
}) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeSummaryId, setActiveSummaryId] = useState(null);
  const [summaryModalOpen, setSummaryModalOpen] = useState(false);
  const [selectedConsultation, setSelectedConsultation] = useState(null);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0
  });

  const loadConsultations = async (page = 1, pageSize = 10) => {
    setLoading(true);
    try {
      const params = { page, page_size: pageSize };
      if (filters?.patientId) {
        params.patient = filters.patientId;
      }
      if (filters?.dateRange?.[0] && filters?.dateRange?.[1]) {
        params.created_at_after = filters.dateRange[0].format("YYYY-MM-DD");
        params.created_at_before = filters.dateRange[1].format("YYYY-MM-DD");
      }
      const data = await getConsultations(params);
      setRows(data.results);
      setPagination({ current: page, pageSize, total: data.count });
      if (onMetaChange) {
        const summarized = data.results.filter((item) => Boolean(item.ai_summary)).length;
        const pending = data.results.length - summarized;
        const patientsInvolved = new Set(data.results.map((item) => item.patient?.id)).size;
        onMetaChange({
          total: data.count,
          summarized,
          pending,
          patientsInvolved
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateSummary = async (consultation) => {
    setActiveSummaryId(consultation.id);
    try {
      const result = await generateSummary(consultation.id);
      setSelectedConsultation(result);
      setSummaryModalOpen(true);
      notification.success({
        message: "Summary Generated",
        description: "AI summary has been generated successfully."
      });
      await loadConsultations(1, pagination.pageSize);
      onDataChanged?.();
    } finally {
      setActiveSummaryId(null);
    }
  };

  const handleViewSummary = (consultation) => {
    setSelectedConsultation(consultation);
    setSummaryModalOpen(true);
  };

  useEffect(() => {
    loadConsultations(1, pagination.pageSize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    filters?.patientId,
    filters?.dateRange?.[0]?.valueOf(),
    filters?.dateRange?.[1]?.valueOf(),
    refreshToken
  ]);

  const columns = [
    {
      title: "Patient Name",
      dataIndex: "patient",
      key: "patient",
      render: (value) => (
        <div>
          <div className="name-cell">
            <span className="name-avatar">{getInitials(value?.full_name)}</span>
            <Typography.Text strong>{value?.full_name}</Typography.Text>
          </div>
          <div className="text-muted" style={{ fontSize: 12, marginTop: 2, paddingLeft: 42 }}>
            {value?.email}
          </div>
        </div>
      )
    },
    {
      title: "Symptoms",
      dataIndex: "symptoms",
      key: "symptoms",
      render: (value) => (
        <Tooltip title={value}>
          <Typography.Text>{value.length > 60 ? `${value.slice(0, 60)}...` : value}</Typography.Text>
        </Tooltip>
      )
    },
    {
      title: "Diagnosis",
      dataIndex: "diagnosis",
      key: "diagnosis",
      render: (value) => (
        <Typography.Text className="text-muted">{value ? (value.length > 60 ? `${value.slice(0, 60)}...` : value) : "—"}</Typography.Text>
      )
    },
    {
      title: "Status",
      dataIndex: "ai_summary",
      key: "status",
      render: (value) =>
        value ? (
          <Tag className="status-tag-summarized" icon={<CheckCircleOutlined />}>
            Summarized
          </Tag>
        ) : (
          <Tag className="status-tag-pending" icon={<ClockCircleOutlined />}>
            Pending
          </Tag>
        )
    },
    {
      title: "Created Date",
      dataIndex: "created_at",
      key: "created_at",
      render: (value) => <span className="text-muted">{dayjs(value).format("MMM D, YYYY")}</span>
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          {!record.ai_summary ? (
            <Button
              type="primary"
              className="btn-gradient"
              icon={<RobotOutlined />}
              loading={activeSummaryId === record.id}
              onClick={() => handleGenerateSummary(record)}
            >
              Generate Summary ✨
            </Button>
          ) : (
            <Button icon={<EyeOutlined />} onClick={() => handleViewSummary(record)}>
              View Summary
            </Button>
          )}
        </Space>
      )
    }
  ];

  if (loading && rows.length === 0) {
    return (
      <div className="loading-skeleton">
        <Skeleton active paragraph={{ rows: 6 }} />
      </div>
    );
  }

  return (
    <>
      <Table
        rowKey="id"
        size="large"
        dataSource={rows}
        columns={columns}
        loading={loading}
        className="table-striped"
        rowClassName={(_, index) => (index % 2 === 0 ? "table-row-even" : "table-row-odd")}
        scroll={{ x: 980 }}
        expandable={{
          expandedRowRender: (record) => (
            <div style={{ padding: "4px 10px" }}>
              <Typography.Text strong>Symptoms</Typography.Text>
              <Typography.Paragraph style={{ marginBottom: 10 }}>{record.symptoms}</Typography.Paragraph>
              <Typography.Text strong>Diagnosis</Typography.Text>
              <Typography.Paragraph style={{ marginBottom: 0 }}>
                {record.diagnosis || "No diagnosis provided."}
              </Typography.Paragraph>
            </div>
          )
        }}
        locale={{
          emptyText: (
            <Empty
              description={
                <Typography.Text type="secondary">
                  No consultations yet
                </Typography.Text>
              }
              image={Empty.PRESENTED_IMAGE_SIMPLE}
            >
              <Button type="primary" className="btn-gradient" icon={<PlusOutlined />} onClick={onAddConsultation}>
                Create first consultation
              </Button>
            </Empty>
          )
        }}
        pagination={{ ...pagination, showSizeChanger: true, pageSizeOptions: ["10", "20", "50"] }}
        onChange={(pager) => loadConsultations(pager.current, pager.pageSize)}
      />
      <AISummaryModal
        open={summaryModalOpen}
        consultation={selectedConsultation}
        onClose={() => {
          setSummaryModalOpen(false);
          setSelectedConsultation(null);
        }}
      />
    </>
  );
}
