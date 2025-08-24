import CustomerManagement from "@/features/distributor/distributor-customer-managment/list-customer";
import Sidebar from "@/layout/sidebar-layout/Sidebar";
import React from "react";

function CustomerManagmentPage() {
  return (
    <div>
      <Sidebar>
        <CustomerManagement />
      </Sidebar>
    </div>
  );
}

export default CustomerManagmentPage;
