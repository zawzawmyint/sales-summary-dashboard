import { Row, Col } from "antd";
import type { GroupSummary } from "../lib/types";
import SummaryCard from "./SummaryCard";

const MainSummarise = ({ summaries }: { summaries: GroupSummary[] }) => {
  return (
    <Row
      gutter={[
        { xs: 8, sm: 16, md: 24 },
        { xs: 8, sm: 16, md: 24 },
      ]}
      style={{ marginBottom: "32px" }}
    >
      {summaries.map((item, index) => (
        <Col xs={24} sm={12} lg={6} key={index}>
          <SummaryCard item={item} isCustomer={false} />
        </Col>
      ))}
    </Row>
  );
};

export default MainSummarise;
