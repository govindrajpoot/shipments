import React, { useState } from "react";
import { Button, Menu, MenuItem } from "@mui/material";

function ShipmentHomepageHeading() {


  return (
    <div className="m-0">
      <div className="d-md-flex justify-content-between align-items-center">
        <div className="mb-24">
          <h3 className="m-0">Shipment Management</h3>
          <p className="text-grey-12 m-0">
            Real-time analytics and shipment overview
          </p>
        </div>

        {/* <div className="mb-24">
          <Button
            className="primary-button"
            variant="contained"
          >
            Add New Order
          </Button>
   
        </div> */}
      </div>
    </div>
  );
}

export default ShipmentHomepageHeading;
