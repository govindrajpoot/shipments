import React from "react";
import StatsOverview from "./components/StatsOverview";
import DailyShipmentsChart from "./components/DailyShipmentsChart";
import ShipmentStatusPieChart from "./components/ShipmentStatusPieChart";
import DashboardOrderTable from "./components/DashboardOrderTable";
import Heading from "./components/DashboardHeading";

function DistributorDashboardHome() {
  return (
    <div>
      <Heading />
      <StatsOverview />

      <div className="row">
        <div className="col-12 col-xxl-6 mb-24">
          <DailyShipmentsChart />
        </div>
        <div className="col-12 col-xxl-6 mb-24">
          <ShipmentStatusPieChart />
        </div>
      </div>

      <div className="row mb-24">
        <DashboardOrderTable />
      </div>
    </div>
  );
}

export default DistributorDashboardHome;
