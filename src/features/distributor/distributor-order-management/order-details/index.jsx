import BreadCrumb from "@/common/ui/BreadCrumb";
import React, { useState } from "react";
import OrderBasicInfo from "./components/OrderBasicInfo";
import OrderShipmentTable from "./components/OrderShipmentTable";
import LabelPrintModal from "@/common/modals/LabelPrintModal";
import { Button } from "@mui/material";
import CreateShipmentModal from "@/common/modals/CreateShipmentModal";

function OrderDetails({ hide = false }) {
  const [openLabelPrintModal, setOpenLabelPrintModal] = useState(false);
  const [openCreateShipmentModal, setOpenCreateShipmentModal] = useState(false);

  const handleOpenLabelPrintModal = () => setOpenLabelPrintModal(true);
  const handleCloseLabelPrintModal = () => setOpenLabelPrintModal(false);
  const handleOpenCreateShipmentModal = () => setOpenCreateShipmentModal(true);
  const handleCloseCreateShipmentModal = () =>
    setOpenCreateShipmentModal(false);

  return (
    <div className="order-details">
      <div className="" hidden={hide}>
        <BreadCrumb
          value={[
            { title: "Order Management", url: "/distributor/orders" },
            { title: "Order Details", url: "#" },
          ]}
        />
      </div>

      <div className="mb-24" hidden={hide}>
        <h3 className="m-0">Order Details & Shipment</h3>
      </div>

      <div className="bg-white border rounded-2 p-20">
        <OrderBasicInfo />
        <OrderShipmentTable
          handleOpenLabelPrintModal={handleOpenLabelPrintModal}
          handleOpenCreateShipmentModal={handleOpenCreateShipmentModal}
        />
        <LabelPrintModal
          open={openLabelPrintModal}
          onClose={handleCloseLabelPrintModal}
        />

        <CreateShipmentModal
          open={openCreateShipmentModal}
          onClose={handleCloseCreateShipmentModal}
        />

        <div className="mt-24 text-end" onClick={handleOpenCreateShipmentModal}>
          <Button className="bg-primary" variant="contained">
            Create New Shipment
          </Button>
        </div>
      </div>
    </div>
  );
}

export default OrderDetails;
