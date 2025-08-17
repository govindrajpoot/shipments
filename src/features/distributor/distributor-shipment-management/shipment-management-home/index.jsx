import React from "react";
import ShipmentHomepageHeading from "./components/ShipmentHomepageHeading";
import OrderListing from "./components/OrderCardListing";
import OrderDetails from "../../distributor-order-management/order-details";

function ShipmentManagementHome() {
  return (
    <div>
      <ShipmentHomepageHeading />

      <div className="row">
        <div className="col-xl-3 ">
          <OrderListing />
        </div>

        <div className="col-xl-9">
          <OrderDetails hide={true} />
        </div>
      </div>
    </div>
  );
}

export default ShipmentManagementHome;
