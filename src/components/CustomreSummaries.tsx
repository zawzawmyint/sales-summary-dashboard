import React from "react";
import { Col, Row } from "antd";
import type { CustomerSummary } from "../lib/types";
import SummaryCard from "./SummaryCard";

const CustomreSummaries = ({
  customerSummaries,
}: {
  customerSummaries: CustomerSummary[];
}) => {
  return (
    <Row
      gutter={[
        { xs: 8, sm: 16, md: 24 },
        { xs: 8, sm: 16, md: 24 },
      ]}
      style={{ marginBottom: "32px" }}
    >
      {customerSummaries.map((customer, index) => (
        <Col xs={24} sm={12} lg={6} key={index}>
          <SummaryCard key={index} item={customer} isCustomer={true} />
        </Col>
      ))}
    </Row>
  );
};

export default CustomreSummaries;
