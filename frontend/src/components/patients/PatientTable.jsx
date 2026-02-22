import React, { useEffect, useState } from "react";
import { PlusOutlined, SearchOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import { Button, Empty, Input, Skeleton, Table, Tag, Typography } from "antd";
import { getPatients } from "../../services/patientService";

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

export default function PatientTable({ refreshToken, onMetaChange, onAddPatient, onRefresh }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0
  });

  const loadPatients = async (page = 1, pageSize = 10, searchValue = debouncedSearch) => {
    setLoading(true);
    try {
      const params = { page, page_size: pageSize };
      if (searchValue) {
        params.full_name = searchValue;
      }
      const data = await getPatients(params);
      setRows(data.results);
      setPagination({ current: page, pageSize, total: data.count });
      onMetaChange?.({ totalPatients: data.count });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPatients(1, pagination.pageSize, debouncedSearch);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshToken, debouncedSearch]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchText.trim());
    }, 350);
    return () => clearTimeout(timer);
  }, [searchText]);

  const columns = [
    {
      title: "Full Name",
      dataIndex: "full_name",
      key: "full_name",
      render: (value) => (
        <div className="name-cell">
          <span className="name-avatar">{getInitials(value)}</span>
          <Typography.Text strong>{value}</Typography.Text>
        </div>
      )
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email"
    },
    {
      title: "Date of Birth",
      dataIndex: "date_of_birth",
      key: "date_of_birth",
      render: (value) => <span className="text-muted">{dayjs(value).format("MMM D, YYYY")}</span>
    },
    {
      title: "Age",
      dataIndex: "age",
      key: "age",
      width: 120,
      render: (value) => <Tag color="purple">{value} yrs</Tag>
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
      <div className="table-toolbar">
        <Input.Search
          value={searchText}
          allowClear
          style={{ maxWidth: 360 }}
          placeholder="Search by full name"
          enterButton={<SearchOutlined />}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </div>
      <Table
        rowKey="id"
        size="large"
        columns={columns}
        dataSource={rows}
        loading={loading ? { spinning: true, tip: "Loading patients..." } : false}
        className="table-striped"
        rowClassName={(_, index) => (index % 2 === 0 ? "table-row-even" : "table-row-odd")}
        scroll={{ x: 760 }}
        pagination={{ ...pagination, showSizeChanger: true, pageSizeOptions: ["10", "20", "50"] }}
        onChange={(pager) => loadPatients(pager.current, pager.pageSize, debouncedSearch)}
        locale={{
          emptyText: (
            <Empty description="No patients yet" image={Empty.PRESENTED_IMAGE_SIMPLE}>
              <Button type="primary" className="btn-gradient" icon={<PlusOutlined />} onClick={onAddPatient}>
                Add your first patient
              </Button>
            </Empty>
          )
        }}
      />
      <Button onClick={onRefresh}>Refresh Table</Button>
    </>
  );
}
