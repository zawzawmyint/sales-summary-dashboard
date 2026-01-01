export interface SalesData {
  countryCode: string;
  countryName: string;
  cityCode: string;
  cityName: string;
  cardinalDirectionsCode: string;
  cardinalDirectionsName: string;
  customerCode: string;
  customerName: string;
  totalGrossAmount: number;
  totalDiscountAmount: number;
  totalTaxAmount: number;
  totalNetAmount: number;
}

export interface Summary {
  totalGrossAmount: number;
  totalDiscountAmount: number;
  totalTaxAmount: number;
  totalNetAmount: number;
}

export interface GroupSummary {
  name: string;
  summary: Summary;
}

export interface CustomerSummary {
  name: string;
  summary: Summary;
}

export type CityCode = "MDY" | "YGN" | "NPT" | null;
export type DirectionCode = "E" | "S" | "N" | "W";
