import React from "react";
import { Typography } from "antd";
import { formatNumber } from "../lib/utils";
const { Text } = Typography;

const TotalItem = ({ text, total }: { text: string; total: number }) => {
  return (
    <div style={{ marginBottom: "8px" }}>
      <Text type="secondary">{text} : </Text>
      <br />
      <Text strong>{formatNumber(total)}</Text>
    </div>
  );
};

export default TotalItem;
