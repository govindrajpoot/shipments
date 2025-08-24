import React, { useState } from "react";
import { HiOutlineCube } from "react-icons/hi2";

function OrderCardListing({ ordersData, loading, selectedId, setSelectedId }) {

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
    const { _id, customerId, productInformation, quantity, numberOfBoxes, orderStatus, shipments } = data;

    return (
      <div
        className={`bg-white border rounded-2 p-16 d-flex justify-content-between align-items-start ${isSelected ? "border-blue-10 bg-blue-2 bg-light" : ""
          }`}
        onClick={onClick}
        style={{ cursor: "pointer" }}
      >
        <div>
          <div className="fw-bold">{"ORD"}</div>
          <div className="text-muted small">{customerId?.name}</div>
          <div className="text-dark">{productInformation}</div>
          <div className="text-muted small">
            {quantity} items • {numberOfBoxes} boxes
          </div>
        </div>

        <div className="text-end">
          <div
            className={`badge ${getStatusBadgeClass(
              orderStatus
            )} mb-2 fw-500 text-capitalize`}
          >
            {orderStatus}
          </div>
          <div className="text-muted small d-flex">Shipments: 0</div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white border rounded-2 p-20" style={{ height: "80vh", overflowY: "auto" }}>
      <div className="mb-24">
        <div className="d-flex gap-2 align-items-center">
          <HiOutlineCube size={20} className="fw-600" />
          <h5 className="fw-600">Orders ({ordersData.length})</h5>
        </div>
      </div>

      {ordersData.map((order) => (
        <div key={order._id} className="mb-16">
          <OrderCard
            data={order}
            isSelected={selectedId === order._id}
            onClick={() => setSelectedId(order._id)}
          />
        </div>
      ))}
    </div>
  );
}

export default OrderCardListing;
