import { Container, Row, Col, Card } from "react-bootstrap";
import { statsCards } from "../config";
import Table from "../components/Table";
import { useState } from "react";
import { columnDefs } from "../config/tableConfig";
import jsonData from "../data/assessment_data.json";
import PageHeader from "../components/common/PageHeader";
import StatsCard from "../components/common/StatsCard";

function DashboardPage() {
  const [rowData] = useState(jsonData?.employees);
  const [colDefs] = useState(columnDefs);

  return (
    <div className="p-4 bg-light min-vh-100">
      <Container fluid>
        <PageHeader
          title="Dashboard"
          subtitle="Welcome back! Here's what's happening today."
        />

        <Row className="mb-4">
          {statsCards.map((stat, index) => (
            <Col key={index} xs={12} sm={6} lg={3} className="mb-4">
              <StatsCard {...stat} />
            </Col>
          ))}
        </Row>

        <Row className="mb-4">
          <Table
            colDefs={colDefs}
            rowData={rowData}
            filterColumns={true}
            showExportData={true}
          />
        </Row>
      </Container>
    </div>
  );
}

export default DashboardPage;
