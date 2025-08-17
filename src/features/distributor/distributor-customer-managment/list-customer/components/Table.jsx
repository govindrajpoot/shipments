import React, { useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import EditIcon from "@mui/icons-material/Edit";
import IconButton from "@mui/material/IconButton";

export default function CustomerTable({ setEdit, setOpen }) {
  const [expandedRows, setExpandedRows] = useState({});

  const customers = [
    {
      name: "John Doe",
      phone: "9876543210",
      email: "john@example.com",
      primaryAddress: "123 Main Street, Mumbai, MH, 400001",
      additionalAddresses: [
        "Office - 456 Business Rd, Pune, MH, 411001",
        "Warehouse - 789 Supply St, Nashik, MH, 422001",
        "Branch - 21 New St, Nagpur, MH, 440001",
      ],
    },
  ];

  const handleEditAddress = (rowIndex, isPrimary, addrIndex = null) => {
    const currentAddress = isPrimary
      ? customers[rowIndex].primaryAddress
      : customers[rowIndex].additionalAddresses[addrIndex];

    const newAddress = prompt("Enter new address:", currentAddress);

    if (newAddress) {
      if (isPrimary) {
        customers[rowIndex].primaryAddress = newAddress;
      } else {
        customers[rowIndex].additionalAddresses[addrIndex] = newAddress;
      }
    }
  };

  const toggleShowAll = (rowIndex) => {
    setExpandedRows((prev) => ({
      ...prev,
      [rowIndex]: !prev[rowIndex],
    }));
  };

  const primaryAddressTemplate = (rowData, { rowIndex }) => {
    return (
      <div style={{ display: "flex", alignItems: "center" }}>
        <span style={{ flex: 1 }}>{rowData.primaryAddress}</span>
        <IconButton
          size="small"
          color="primary"
          onClick={() => handleEditAddress(rowIndex, true)}
        >
          <EditIcon fontSize="small" />
        </IconButton>
      </div>
    );
  };

  const additionalAddressTemplate = (rowData, { rowIndex }) => {
    const isExpanded = expandedRows[rowIndex];
    const addressesToShow = isExpanded
      ? rowData.additionalAddresses
      : rowData.additionalAddresses.slice(0, 1);

    return (
      <div>
        {addressesToShow.map((address, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "4px",
            }}
          >
            <span>{address}</span>
            <IconButton
              size="small"
              color="primary"
              onClick={() => handleEditAddress(rowIndex, false, index)}
            >
              <EditIcon fontSize="small" />
            </IconButton>
          </div>
        ))}

        {rowData.additionalAddresses.length > 1 && (
          <p
            style={{
              color: "#1976d2",
              cursor: "pointer",
              fontSize: "0.85rem",
              margin: 0,
            }}
            onClick={() => toggleShowAll(rowIndex)}
          >
            {!isExpanded
              ? `${rowData.additionalAddresses.length - 1} More Address...`
              : "Show Less"}
          </p>
        )}
      </div>
    );
  };
  const actionBodyTemplate = (rowData) => {
    return (
      <IconButton
        size="small"
        color="primary"
        className="border-0 bg-transparent p-0"
        onClick={() => {
          setEdit(true);
          setOpen(true);
        }}
      >
        <EditIcon fontSize="small" />
      </IconButton>
    );
  };

  return (
    <DataTable
      value={customers}
      paginator
      rows={10}
      className="table-sm border bordered-table"
      style={{ minHeight: "43rem" }}
      responsiveLayout="scroll"
    >
      <Column field="name" header="Name" />
      <Column field="phone" header="Phone" />
      <Column field="email" header="Email" />
      <Column
        header="Primary Address"
        body={primaryAddressTemplate}
        style={{ width: "30%" }}
      />
      <Column
        header="Additional Addresses"
        body={additionalAddressTemplate}
        style={{ width: "30%" }}
      />
      <Column
        header="Action"
        body={actionBodyTemplate}
        style={{ width: "80px", textAlign: "center" }}
      />
    </DataTable>
  );
}
