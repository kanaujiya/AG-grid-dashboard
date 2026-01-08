import { Container, Row } from "react-bootstrap";
import Table from "../components/Table";
import { columnDefs } from "../config/tableConfig";
import jsonData from "../data/assessment_data.json";
import { useState } from "react";
import PageHeader from "../components/common/PageHeader";

function AnalyticsPage() {
  const [colDefs] = useState(columnDefs);
  const [rowData] = useState(jsonData?.employees);
  return (
    <div className="p-4 bg-light min-vh-100">
      <Container fluid>
        <PageHeader
          title="Analytics"
          subtitle="View your detailed analytics and insights."
        />

        <Row>
          <Table
            colDefs={colDefs}
            rowData={rowData}
            filterColumns={false}
            showExportData={false}
          />
        </Row>
      </Container>
    </div>
  );
}

export default AnalyticsPage;
