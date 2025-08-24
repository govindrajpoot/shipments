import React from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Chip } from "@mui/material";

const DashboardOrderTable = () => {
  const orders = [
    {
      order: "SFP000006",
      customer: "champs",
      product: "Cameras",
      qty: 150,
      value: "-",
      status: "pending",
      shippedTotal: "0/0",
      tracking: "-",
      courier: "-",
      delivery: "-",
      address: "-",
    },
    {
      order: "SFP000005",
      customer: "Makvel",
      product: "test",
      qty: 1,
      value: "-",
      status: "cancelled",
      shippedTotal: "0/2 (2 pending)",
      tracking: "H54437102",
      courier: "dtdc",
      delivery: "-",
      address: "Industrial road, bangalore, karnataka",
    },
    {
      order: "SFP000004",
      customer: "Makvel",
      product: "636",
      qty: 1,
      value: "-",
      status: "shipped",
      shippedTotal: "2/3 (1 pending)",
      tracking: "TRK89558527",
      courier: "delhivery",
      delivery: "-",
      address: "Industrial road, bangalore, karnataka",
    },
    {
      order: "SFP000003",
      customer: "MakineniSoftinc",
      product: "Cameras cc",
      qty: 12,
      value: "-",
      status: "shipped",
      shippedTotal: "1/1",
      tracking: "TRK32394099",
      courier: "delhivery",
      delivery: "-",
      address: "askldf , laksjdf, Kerala1, kerala",
    },
    {
      order: "SFP000002",
      customer: "champs",
      product: "hardware",
      qty: 1,
      value: "-",
      status: "cancelled",
      shippedTotal: "1/1",
      tracking: "TRK22260011",
      courier: "dtdc",
      delivery: "-",
      address: "aksfas, bangalore, karnataka, India",
    },
    {
      order: "SFP000001",
      customer: "Makvel",
      product: "Cameras",
      qty: 100,
      value: "-",
      status: "shipped",
      shippedTotal: "2/4 (1 pending)",
      tracking: "TRK10069339",
      courier: "ecom",
      delivery: "-",
      address: "Industrial road, bangalore, karnataka",
    },
  ];

  const statusBodyTemplate = (rowData) => {
    const statusColorMap = {
      pending: { label: "Pending", color: "warning" },
      shipped: { label: "Shipped", color: "success" },
      cancelled: { label: "Cancelled", color: "error" },
    };

    const statusKey = rowData.status?.toLowerCase();
    const chipData = statusColorMap[statusKey] || {
      label: statusKey,
      color: "default",
    };

    return <Chip label={chipData.label} color={chipData.color} size="small" />;
  };

  return (
    <div className="col-12">
      <div className="bg-white border rounded-2">
        <div className="p-20">
          <h5>Shipment Status Distribution</h5>
          <p className="m-0 fs-14 text-grey-12">Shipments processed by day</p>
        </div>
        <DataTable
          value={orders}
          paginator
          rows={10}
          className="table-sm border bordered-table"
          responsiveLayout="scroll"
        >
          <Column field="order" header="Order" className="" />
          <Column field="customer" header="Customer" />
          <Column field="product" header="Product" />
          <Column field="qty" header="Qty" />
          <Column field="value" header="Value" />
          <Column field="status" header="Status" body={statusBodyTemplate} />
          <Column field="shippedTotal" header="Shipped/Total" />
          <Column field="tracking" header="Tracking" />
          <Column field="courier" header="Courier" />
          <Column field="delivery" header="Est. Delivery" />
          <Column field="address" header="Shipping Address" />
        </DataTable>
      </div>
    </div>
  );
};

export default DashboardOrderTable;
