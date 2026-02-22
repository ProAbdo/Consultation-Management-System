import React, { useState } from "react";
import { TeamOutlined, UserAddOutlined } from "@ant-design/icons";
import { Button, Card, Col, Row } from "antd";
import PageHeader from "../components/common/PageHeader";
import StatsCard from "../components/common/StatsCard";
import PatientForm from "../components/patients/PatientForm";
import PatientTable from "../components/patients/PatientTable";

export default function PatientsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [refreshToken, setRefreshToken] = useState(0);
  const [metrics, setMetrics] = useState({
    totalPatients: 0
  });

  const refreshTable = () => setRefreshToken((prev) => prev + 1);

  return (
    <div className="page-transition">
      <PageHeader
        title="Patients"
        subtitle="Manage your patient records"
        actionButton={
          <Button type="primary" className="btn-gradient" icon={<UserAddOutlined />} onClick={() => setIsModalOpen(true)}>
            Add Patient
          </Button>
        }
      />

      <Row gutter={[24, 24]}>
        <Col xs={24} md={12} xl={8}>
          <StatsCard
            icon={<TeamOutlined />}
            title="Total Patients"
            value={metrics.totalPatients}
            color="#6C5CE7"
            bgColor="rgba(108, 92, 231, 0.15)"
          />
        </Col>
      </Row>

      <Card className="card-soft" style={{ marginTop: 24 }}>
        <PatientTable
          refreshToken={refreshToken}
          onMetaChange={setMetrics}
          onAddPatient={() => setIsModalOpen(true)}
          onRefresh={refreshTable}
        />
      </Card>

      <PatientForm
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={() => {
          setIsModalOpen(false);
          refreshTable();
        }}
      />
    </div>
  );
}
