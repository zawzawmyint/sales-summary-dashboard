import React, { useState, useEffect } from "react";
import { Spin, Typography } from "antd";
import type {
  CityCode,
  CustomerSummary,
  DirectionCode,
  GroupSummary,
  SalesData,
  Summary,
} from "./lib/types";
import Filters from "./components/Filters";
import MainSummarise from "./components/MainSummarise";
import CustomreSummaries from "./components/CustomreSummaries";

const { Title } = Typography;

export default function SalesDashboard() {
  const [salesData, setSalesData] = useState<SalesData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [country, setCountry] = useState<string>("MM");
  const [city, setCity] = useState<CityCode>(null);

  // Fetch data from API
  useEffect(() => {
    fetch("https://json-server-production-4a3f.up.railway.app/sales")
      .then((res) => res.json())
      .then((data: SalesData[]) => {
        setSalesData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  }, []);

  // Filter data based on country and city
  const getFilteredData = (): SalesData[] => {
    let filtered = salesData.filter((item) => item.countryCode === country);
    if (city) {
      filtered = filtered.filter((item) => item.cityCode === city);
    }
    return filtered;
  };

  // Calculate summary for a group of data
  const calculateSummary = (data: SalesData[]): Summary => {
    return data.reduce(
      (acc, item) => {
        acc.totalGrossAmount += item.totalGrossAmount;
        acc.totalDiscountAmount += item.totalDiscountAmount;
        acc.totalTaxAmount += item.totalTaxAmount;
        acc.totalNetAmount += item.totalNetAmount;
        return acc;
      },
      {
        totalGrossAmount: 0,
        totalDiscountAmount: 0,
        totalTaxAmount: 0,
        totalNetAmount: 0,
      }
    );
  };

  // Get summaries based on filter selection
  const getSummaries = (): GroupSummary[] => {
    const filtered = getFilteredData();

    if (!city) {
      // Only country selected , group by city
      const cities: CityCode[] = ["MDY", "YGN", "NPT"];
      const allSummary = calculateSummary(filtered);

      const citySummaries = cities.map((cityCode) => {
        const cityData = filtered.filter((item) => item.cityCode === cityCode);
        const cityName = cityData[0]?.cityName || cityCode || "";
        return {
          name: cityName,
          summary: calculateSummary(cityData),
        };
      });

      console.log(citySummaries);

      return [{ name: "ALL", summary: allSummary }, ...citySummaries];
    } else {
      // Both country and city selected , group by directions
      const directions: DirectionCode[] = ["E", "S", "N", "W"];
      const allSummary = calculateSummary(filtered);

      const directionSummaries = directions
        .map((dirCode) => {
          const dirData = filtered.filter(
            (item) => item.cardinalDirectionsCode === dirCode
          );
          const dirName = dirData[0]?.cardinalDirectionsName || dirCode;
          return {
            name: dirName,
            summary: calculateSummary(dirData),
          };
        })
        .filter((item) => item.summary.totalGrossAmount > 0); // Only show directions with data

      return [{ name: "ALL", summary: allSummary }, ...directionSummaries];
    }
  };

  // Get customer summaries
  const getCustomerSummaries = (): CustomerSummary[] => {
    const filtered = getFilteredData();
    const customerMap: { [key: string]: CustomerSummary } = {};

    filtered.forEach((item) => {
      // Add customer to map if not exists
      if (!customerMap[item.customerCode]) {
        customerMap[item.customerCode] = {
          name: item.customerName,
          summary: {
            totalGrossAmount: 0,
            totalDiscountAmount: 0,
            totalTaxAmount: 0,
            totalNetAmount: 0,
          },
        };
      }

      // Add sales data to existing customer summary
      customerMap[item.customerCode].summary.totalGrossAmount +=
        item.totalGrossAmount;
      customerMap[item.customerCode].summary.totalDiscountAmount +=
        item.totalDiscountAmount;
      customerMap[item.customerCode].summary.totalTaxAmount +=
        item.totalTaxAmount;
      customerMap[item.customerCode].summary.totalNetAmount +=
        item.totalNetAmount;
    });

    return Object.values(customerMap); // convert map to array
  };

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <Spin size="large" />
      </div>
    );
  }

  const summaries = getSummaries();
  const customerSummaries = getCustomerSummaries();

  return (
    <div style={{ maxWidth: "90%", margin: "auto", minHeight: "100vh" }}>
      <Title level={2} style={{ marginBottom: "24px" }}>
        Sales Summary Dashboard
      </Title>

      {/* Filters */}
      <Filters
        country={country}
        setCountry={setCountry}
        city={city}
        setCity={setCity}
      />

      {/* Main Summaries */}
      <Title level={4}>Summary by {city ? "Direction" : "City"}</Title>
      <MainSummarise summaries={summaries} />

      {/* Customer Summaries */}
      <Title level={4}>Summary by Customer</Title>
      <CustomreSummaries customerSummaries={customerSummaries} />
    </div>
  );
}
