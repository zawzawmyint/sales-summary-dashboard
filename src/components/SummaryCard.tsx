import React from "react";
import { Card } from "antd";
import type { CustomerSummary, GroupSummary } from "../lib/types";
import TotalItem from "./TotalItem";

const SummaryCard = ({
  item,
  isCustomer,
}: {
  item: GroupSummary | CustomerSummary;
  isCustomer: boolean;
}) => {
  return (
    <Card
      hoverable
      title={
        <>
          {isCustomer ? "👤" : "🏡"} {item.name}
        </>
      }
      bordered
      style={{
        background: item.name === "ALL" ? "#e6f7ff" : "#fff",
        borderColor: item.name === "ALL" ? "#1890ff" : "#d9d9d9",
      }}
    >
      <TotalItem text="Gross Amount" total={item.summary.totalGrossAmount} />
      <TotalItem
        text="Discount Amount"
        total={item.summary.totalDiscountAmount}
      />
      <TotalItem text="Tax Amount" total={item.summary.totalTaxAmount} />
      <TotalItem text="Net Amount" total={item.summary.totalNetAmount} />
    </Card>
  );
};

export default SummaryCard;
