import React, { useEffect, useState } from "react";
import OrderListingHeading from "./components/OrderListingHeading";
import OrderTable from "./components/OrderTable";
import OrderListingFilters from "./components/OrderListingFilters";
import { ordersListAPI } from "@/routes/api-routes/dashboardApiRoutes";

function OrderListing() {
  const [loading, setLoading] = useState(false);
  const [ordersData, setOrdersData] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const orderListing = async () => {
    setLoading(true);
    try {
      const res = await ordersListAPI();
      setOrdersData(res?.data?.orders);
      setTotalCount(res?.data?.count);
    } catch (err) {
      showToast(500, "Server Error Plese try again later");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    orderListing();
  }, []);
  return (
    <div>
      <OrderListingHeading />
      <div className="bg-white border rounded-2">
        <div className="px-20 d-md-flex justify-content-between align-items-center gap-2">
          <h5 className="my-16 fw-600">Order Listing</h5>
          <OrderListingFilters />
        </div>

        <OrderTable
          ordersData={ordersData}
          loading={loading}
          totalCount={totalCount}
        />
      </div>
    </div>
  );
}

export default OrderListing;
