import ShipmentManagementHome from "@/features/distributor/distributor-shipment-management/shipment-management-home";
import Sidebar from "@/layout/sidebar-layout/Sidebar";
import React from "react";

function ShipmentManagementHomepage() {
  return (
    <div>
      <Sidebar>
        <ShipmentManagementHome />
      </Sidebar>
    </div>
  );
}

export default ShipmentManagementHomepage;
