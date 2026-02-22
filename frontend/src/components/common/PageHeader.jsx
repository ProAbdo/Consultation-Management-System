import React from "react";
import { Col, Row, Typography } from "antd";

export default function PageHeader({ title, subtitle, actionButton }) {
  return (
    <Row className="page-header" gutter={[16, 16]} align="middle" justify="space-between">
      <Col flex="auto">
        <Typography.Title level={2} className="page-header-title">
          {title}
        </Typography.Title>
        <div className="page-header-subtitle">{subtitle}</div>
      </Col>
      <Col>{actionButton}</Col>
    </Row>
  );
}
