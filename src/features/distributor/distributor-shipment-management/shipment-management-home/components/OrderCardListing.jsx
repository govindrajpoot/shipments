import React, { useState } from "react";
import { HiOutlineCube } from "react-icons/hi2";

function OrderCardListing() {
  const [selectedId, setSelectedId] = useState(null);

  const dummyOrders = [
    {
      id: "SFP000006",
      customer: "Champs",
      product: "Cameras",
      items: 150,
      boxes: 15,
      status: "Pending",
      shipments: 0,
    },
    {
      id: "SFP000005",
      customer: "Makvel",
      product: "Lenses",
      items: 10,
      boxes: 2,
      status: "Confirmed",
      shipments: 1,
    },
    {
      id: "SFP000004",
      customer: "Zoomtron",
      product: "Tripods",
      items: 40,
      boxes: 5,
      status: "Completed",
      shipments: 4,
    },
    {
      id: "SFP000003",
      customer: "Pixco",
      product: "Lighting Kit",
      items: 8,
      boxes: 1,
      status: "Cancelled",
      shipments: 0,
    },
    {
      id: "SFP000002",
      customer: "FocusTech",
      product: "Microphones",
      items: 20,
      boxes: 2,
      status: "Processing",
      shipments: 1,
    },
    {
      id: "SFP000001",
      customer: "Optix",
      product: "Monitors",
      items: 5,
      boxes: 1,
      status: "Pending",
      shipments: 0,
    },
  ];

  const getStatusBadgeClass = (status) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "bg-yellow-4 text-dark";
      case "confirmed":
        return "bg-info text-white";
      case "completed":
        return "bg-green-7 text-white";
      case "cancelled":
        return "bg-danger text-white";
      case "processing":
        return "bg-primary text-white";
      default:
        return "bg-secondary text-white";
    }
  };

  const OrderCard = ({ data, isSelected, onClick }) => {
    const { id, customer, product, items, boxes, status, shipments } = data;

    return (
      <div
        className={`bg-white border rounded-2 p-16 d-flex justify-content-between align-items-start ${
          isSelected ? "border-blue-10 bg-blue-2 bg-light" : ""
        }`}
        onClick={onClick}
        style={{ cursor: "pointer" }}
      >
        <div>
          <div className="fw-bold">{id}</div>
          <div className="text-muted small">{customer}</div>
          <div className="text-dark">{product}</div>
          <div className="text-muted small">
            {items} items • {boxes} boxes
          </div>
        </div>

        <div className="text-end">
          <div
            className={`badge ${getStatusBadgeClass(
              status
            )} mb-2 fw-500 text-capitalize`}
          >
            {status}
          </div>
          <div className="text-muted small">Shipments: {shipments}</div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white border rounded-2 p-20">
      <div className="mb-24">
        <div className="d-flex gap-2 align-items-center">
          <HiOutlineCube size={20} className="fw-600" />
          <h5 className="fw-600">Orders ({dummyOrders.length})</h5>
        </div>
      </div>

      {dummyOrders.map((order) => (
        <div key={order.id} className="mb-16">
          <OrderCard
            data={order}
            isSelected={selectedId === order.id}
            onClick={() => setSelectedId(order.id)}
          />
        </div>
      ))}
    </div>
  );
}

export default OrderCardListing;
