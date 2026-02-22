import React from "react";
import { Card, Col, Row, Typography } from "antd";

export default function StatsCard({ icon, title, value, color, bgColor }) {
  return (
    <Card className="card-soft" bodyStyle={{ padding: 18 }}>
      <Row align="middle" gutter={14} wrap={false}>
        <Col>
          <span className="stats-icon-wrap" style={{ color, backgroundColor: bgColor || `${color}22` }}>
            {icon}
          </span>
        </Col>
        <Col flex="auto">
          <Typography.Text className="stats-value">{value}</Typography.Text>
          <div className="stats-title">{title}</div>
        </Col>
      </Row>
    </Card>
  );
}
