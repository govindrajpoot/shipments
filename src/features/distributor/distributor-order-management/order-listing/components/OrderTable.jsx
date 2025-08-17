import React from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button, Chip } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { formatDateFromDDMMYY } from "@/utils/constantFunction";
import EditIcon from "@mui/icons-material/Edit";

const OrderTable = ({ loading, ordersData, totalCount }) => {
  const navigate = useNavigate();

  // ✅ status chip rendering
  const statusBodyTemplate = (rowData) => {
    const statusColorMap = {
      pending: { label: "Pending", color: "bg-yellow-200 text-yellow-800" },
      shipped: { label: "Shipped", color: "bg-green-200 text-green-800" },
      cancelled: { label: "Cancelled", color: "bg-red-200 text-red-800" },
    };

    const statusKey = rowData.orderStatus?.toLowerCase();
    const chipData = statusColorMap[statusKey] || {
      label: statusKey,
      color: "bg-gray-200 text-gray-800",
    };

    return (
      <Chip
        label={chipData.label}
        className={`${chipData.color} w-100`}
        size="small"
      />
    );
  };

  // ✅ clickable order id
  const orderIdTemplate = (rowData) => {
    return (
      <span
        className="text-blue-600 cursor-pointer"
        onClick={() => navigate(`/order-details/${rowData._id}`)}
      >
        {rowData._id}
      </span>
    );
  };

  // ✅ customer info
  const customerTemplate = (rowData) => {
    return (
      <div>
        <div className="font-semibold">{rowData.customerId?.name}</div>
        <div className="text-sm text-gray-500">{rowData.customerId?.email}</div>
        <div className="text-sm text-gray-500">{rowData.customerId?.phone}</div>
      </div>
    );
  };
  const actionBodyTemplate = (rowData) => {
    return (
      <Button
        variant="contained"
        size="small"
        className="border-0 bg-gray"
        onClick={() =>
          navigate(`/distributor/orders/edit-order/${rowData._id}`)
        }
      >
        <EditIcon fontSize="small" />
      </Button>
    );
  };
  return (
    <DataTable
      value={ordersData}
      paginator
      rows={10}
      className="table-sm border bordered-table"
      style={{ minHeight: "43rem" }}
      responsiveLayout="scroll"
      loading={loading}
      totalRecords={totalCount}
    >
      <Column field="_id" header="Order ID" body={orderIdTemplate} />
      <Column field="customerId" header="Customer" body={customerTemplate} />
      <Column field="productInformation" header="Product" />
      <Column field="quantity" header="Qty" />
      <Column field="orderValue" header="Value" />
      <Column field="orderStatus" header="Status" body={statusBodyTemplate} />
      <Column field="numberOfBoxes" header="Boxes" />
      <Column field="weight" header="Weight (kg)" />
      <Column
        field="orderDate"
        header="Order Date"
        body={(rowData) => formatDateFromDDMMYY(rowData?.orderDate)}
      />

      <Column field="productDescription" header="Description" />
      <Column field="specialInstructions" header="Instructions" />
      <Column header="Action" body={actionBodyTemplate} />
    </DataTable>
  );
};

export default OrderTable;
