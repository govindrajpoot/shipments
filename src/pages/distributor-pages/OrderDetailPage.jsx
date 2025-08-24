import OrderDetails from "@/features/distributor/distributor-order-management/order-details";
import Sidebar from "@/layout/sidebar-layout/Sidebar";
import React from "react";

function OrderDetailPage() {
  return (
    <div>
      <Sidebar>
        <OrderDetails />
      </Sidebar>
    </div>
  );
}

export default OrderDetailPage;
