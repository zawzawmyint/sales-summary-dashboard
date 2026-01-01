# Sales Summary Dashboard

## Overview

A simple Sales Dashboard application built with React, TypeScript, and Ant Design. It visualizes sales data, offering summaries based on geographical locations and specific customer details.

## Brief Description

This application fetches sales data from a remote API and presents it in an interactive dashboard. Users can filter sales by country and city to view aggregated financial metrics like Gross Amount, Discount, Tax, and Net Amount. The dashboard dynamically updates to show summaries by city or cardinal direction based on the selected filters.

## Features

- **Sales Data Visualization**: View key sales metrics at a glance.
- **Dynamic Filtering**: Filter data by Country and City.
- **Aggregated Summaries**:
  - View total sales for the selected region.
  - Breakdown by City when viewing a Country.
  - Breakdown by Direction (North, South, East, West) when viewing a specific City.
- **Customer Insights**: View sales summaries for individual customers.
- **Responsive Design**: Built with Ant Design for a clean and responsive UI.

## Tech Stack

- **Frontend Framework**: React 19
- **Language**: TypeScript
- **Build Tool**: Vite
- **UI Library**: Ant Design (antd)

## Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/zawzawmyint/sales-summary-dashboard.git
   cd sales-summary-dashboard
   ```

2. **Install dependencies:**

   ```bash
   pnpm install
   ```

3. **Run the development server:**

   ```bash
   pnpm run dev
   ```

4. **Build for production:**
   ```bash
   pnpm run build
   ```
