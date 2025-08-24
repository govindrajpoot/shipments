import DistributorDashboardHome from "@/features/distributor/distributor-dashboard-home";
import Sidebar from "@/layout/sidebar-layout/Sidebar";
import React from "react";

function DistributorDashboardHomepage() {
  return (
    <div>
      <Sidebar>
        <DistributorDashboardHome />
      </Sidebar>
    </div>
  );
}

export default DistributorDashboardHomepage;
