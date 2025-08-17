import OrderListing from "@/features/distributor/distributor-order-management/order-listing";
import Sidebar from "@/layout/sidebar-layout/Sidebar";
import React from "react";

function OrderListingPage() {
  return (
    <div>
      <Sidebar>
        <OrderListing />
      </Sidebar>
    </div>
  );
}

export default OrderListingPage;
