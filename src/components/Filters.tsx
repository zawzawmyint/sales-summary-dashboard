import { Select, Row, Col, Typography } from "antd";
import type { CityCode } from "../lib/types";

const { Text } = Typography;
const { Option } = Select;

const Filters = ({
  country,
  setCountry,
  city,
  setCity,
}: {
  country: string;
  setCountry: (value: string) => void;
  city: CityCode;
  setCity: (value: CityCode) => void;
}) => {
  return (
    <Row gutter={16} style={{ marginBottom: "24px" }}>
      <Col xs={24} sm={12} lg={6}>
        <Text strong>Country:</Text>
        <Select
          value={country}
          onChange={(value: string) => setCountry(value)}
          style={{ width: "100%", marginTop: "8px" }}
        >
          <Option value="MM">Myanmar (MM)</Option>
        </Select>
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <Text strong>City:</Text>
        <Select
          value={city}
          onChange={(value: CityCode) => setCity(value)}
          allowClear
          placeholder="Select City"
          style={{ width: "100%", marginTop: "8px" }}
        >
          <Option value="MDY">Mandalay (MDY)</Option>
          <Option value="YGN">Yangon (YGN)</Option>
          <Option value="NPT">Naypyitaw (NPT)</Option>
        </Select>
      </Col>
    </Row>
  );
};

export default Filters;
