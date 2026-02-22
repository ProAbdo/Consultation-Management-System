import React, { useEffect, useState } from "react";
import { CheckCircleOutlined, ClockCircleOutlined, FileTextOutlined, PlusOutlined, TeamOutlined } from "@ant-design/icons";
import { Button, Card, Col, DatePicker, Row, Select } from "antd";
import PageHeader from "../components/common/PageHeader";
import StatsCard from "../components/common/StatsCard";
import ConsultationForm from "../components/consultations/ConsultationForm";
import ConsultationTable from "../components/consultations/ConsultationTable";
import { getPatients } from "../services/patientService";

export default function ConsultationsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [refreshToken, setRefreshToken] = useState(0);
  const [patientFilter, setPatientFilter] = useState(undefined);
  const [dateRange, setDateRange] = useState([]);
  const [patientOptions, setPatientOptions] = useState([]);
  const [metrics, setMetrics] = useState({
    total: 0,
    summarized: 0,
    pending: 0,
    patientsInvolved: 0
  });

  const loadPatients = async () => {
    const response = await getPatients({ page: 1, page_size: 100 });
    setPatientOptions(
      response.results.map((patient) => ({
        label: `${patient.full_name} (${patient.email})`,
        value: patient.id
      }))
    );
  };

  useEffect(() => {
    loadPatients();
  }, []);

  const refreshTable = () => setRefreshToken((prev) => prev + 1);
  const clearFilters = () => {
    setPatientFilter(undefined);
    setDateRange([]);
    refreshTable();
  };

  return (
    <div className="page-transition">
      <PageHeader
        title="Consultations"
        subtitle="Track and manage medical consultations"
        actionButton={
          <Button type="primary" className="btn-gradient" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>
            New Consultation
          </Button>
        }
      />

      <Row gutter={[24, 24]}>
        <Col xs={24} sm={12} xl={6}>
          <StatsCard
            icon={<FileTextOutlined />}
            title="Total"
            value={metrics.total}
            color="#6C5CE7"
            bgColor="rgba(108, 92, 231, 0.15)"
          />
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <StatsCard
            icon={<CheckCircleOutlined />}
            title="Summarized"
            value={metrics.summarized}
            color="#00B894"
            bgColor="rgba(0, 184, 148, 0.16)"
          />
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <StatsCard
            icon={<ClockCircleOutlined />}
            title="Pending"
            value={metrics.pending}
            color="#FDCB6E"
            bgColor="rgba(253, 203, 110, 0.25)"
          />
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <StatsCard
            icon={<TeamOutlined />}
            title="Patients Involved"
            value={metrics.patientsInvolved}
            color="#00CEC9"
            bgColor="rgba(0, 206, 201, 0.18)"
          />
        </Col>
      </Row>

      <Card className="card-soft" style={{ marginTop: 24 }}>
        <Card className="filter-card" bodyStyle={{ padding: 14 }} style={{ marginBottom: 16 }}>
          <Row gutter={[12, 12]}>
            <Col xs={24} md={12}>
              <Select
                allowClear
                showSearch
                placeholder="Filter by patient"
                optionFilterProp="label"
                options={patientOptions}
                value={patientFilter}
                onChange={(value) => setPatientFilter(value)}
                style={{ width: "100%" }}
              />
            </Col>
            <Col xs={24} md={12}>
              <DatePicker.RangePicker
                value={dateRange.length ? dateRange : null}
                onChange={(value) => setDateRange(value || [])}
                style={{ width: "100%" }}
              />
            </Col>
          </Row>
          <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
            <Button onClick={clearFilters}>Clear Filters</Button>
            <Button onClick={refreshTable}>Refresh</Button>
          </div>
        </Card>

        <ConsultationTable
          filters={{ patientId: patientFilter, dateRange }}
          refreshToken={refreshToken}
          onDataChanged={refreshTable}
          onMetaChange={setMetrics}
          onAddConsultation={() => setIsModalOpen(true)}
        />
      </Card>

      <ConsultationForm
        open={isModalOpen}
        patients={patientOptions}
        onClose={() => setIsModalOpen(false)}
        onSuccess={() => {
          setIsModalOpen(false);
          refreshTable();
        }}
      />
    </div>
  );
}
