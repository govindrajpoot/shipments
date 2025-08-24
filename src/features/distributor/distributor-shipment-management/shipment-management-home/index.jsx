import React, { useEffect, useState } from "react";
import ShipmentHomepageHeading from "./components/ShipmentHomepageHeading";
import OrderListing from "./components/OrderCardListing";
import OrderDetails from "../../distributor-order-management/order-details";
import { ordersListAPI } from "@/routes/api-routes/dashboardApiRoutes";

function ShipmentManagementHome() {
  const [loading, setLoading] = useState(false);
  const [ordersData, setOrdersData] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [selectedId, setSelectedId] = useState();

  const orderListing = async () => {
    setLoading(true);
    try {
      const res = await ordersListAPI();
      console.log("res", res);
      setOrdersData(res?.data?.orders);
      setSelectedId(res?.data?.orders[0]?._id);
      setTotalCount(res?.data?.count);
    } catch (err) {
      showToast(500, "Server Error Plese try again later");
    } finally {
      setLoading(false);
    }
  };
  console.log("ordersData", selectedId);
  useEffect(() => {
    orderListing();
  }, []);
  return (
    <div>
      <ShipmentHomepageHeading />

      <div className="row">
        <div className="col-xl-3 ">
          <OrderListing loading={loading} ordersData={ordersData} selectedId={selectedId} />
        </div>

        <div className="col-xl-9">
          <OrderDetails hide={true} />
        </div>
      </div>
    </div>
  );
}

export default ShipmentManagementHome;
