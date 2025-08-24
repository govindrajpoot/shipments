import React, { useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import EditIcon from "@mui/icons-material/Edit";
import IconButton from "@mui/material/IconButton";

export default function CustomerTable({ setEdit, setOpen, customerList, loading, setEditId }) {
  const [expandedRows, setExpandedRows] = useState({});

  // Handles edit for primary or additional address
  const handleEditAddress = (rowId, isPrimary, addrIndex = null) => {
    const row = customerList.find((c) => c.id === rowId);
    const addresses = row.addresses;

    const targetAddr = isPrimary
      ? addresses.find((addr) => addr.primary)
      : addresses[addrIndex];

    const newAddress = prompt("Enter new address:", targetAddr?.fullAddress);

    if (newAddress) {
      if (isPrimary) {
        targetAddr.fullAddress = newAddress;
      } else {
        row.addresses[addrIndex].fullAddress = newAddress;
      }
      // Ideally trigger parent update here with setCustomerList
    }
  };

  const toggleShowAll = (rowId) => {
    setExpandedRows((prev) => ({
      ...prev,
      [rowId]: !prev[rowId],
    }));
  };

  const primaryAddressTemplate = (rowData) => {
    const primaryAddress = rowData.addresses.find((addr) => addr.primary);
    return (
      <div style={{ display: "flex", alignItems: "center" }}>
        <span style={{ flex: 1 }}>{primaryAddress?.fullAddress}</span>
        {/* <IconButton
          size="small"
          color="primary"
          onClick={() => handleEditAddress(rowData.id, true)}
        >
          <EditIcon fontSize="small" />
        </IconButton> */}
      </div>
    );
  };

  const additionalAddressTemplate = (rowData) => {
    const isExpanded = expandedRows[rowData.id] || false;
    const additionalAddresses = rowData.addresses.filter((a) => !a.primary);

    const addressesToShow = isExpanded
      ? additionalAddresses
      : additionalAddresses.slice(0, 1);

    return (
      <div>
        {addressesToShow.map((address, index) => (
          <div
            key={address.id || index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "4px",
            }}
          >
            <span>{address?.fullAddress}</span>
            {/* <IconButton
              size="small"
              color="primary"
              onClick={() => handleEditAddress(rowData.id, false, index)}
            >
              <EditIcon fontSize="small" />
            </IconButton> */}
          </div>
        ))}

        {additionalAddresses.length > 1 && (
          <span
            style={{
              color: "#1976d2",
              cursor: "pointer",
              fontSize: "0.85rem",
              display: "inline-block",
            }}
            onClick={() => toggleShowAll(rowData.id)}
          >
            {!isExpanded
              ? `Show ${additionalAddresses.length - 1} More`
              : "Show Less"}
          </span>
        )}
      </div>
    );
  };

  const actionBodyTemplate = (rowData) => {
    console.log("rowData", rowData);
    return (
      <IconButton
        size="small"
        color="primary"
        className="border-0 bg-transparent p-0"
        onClick={() => {
          setEdit(true);
          setOpen(true);
          setEditId(rowData?.id);
        }}
      >
        <EditIcon fontSize="small" />
      </IconButton>
    );
  };

  return (
    <DataTable
      key={JSON.stringify(expandedRows)}
      value={customerList}
      paginator
      rows={10}
      className="table-sm border bordered-table"
      style={{ minHeight: "43rem" }}
      responsiveLayout="scroll"
      loading={loading}
      // 🔥 Key trick: force re-render when expandedRows changes
      rowClassName={(rowData) => (expandedRows[rowData.id] ? "expanded" : "")}
    >
      <Column field="name" header="Name" />
      <Column field="phone" header="Phone" />
      <Column field="email" header="Email" />
      <Column
        header="Primary Address"
        body={(rowData) => primaryAddressTemplate(rowData)}
        style={{ width: "30%" }}
      />
      <Column
        header="Additional Addresses"
        body={(rowData) => additionalAddressTemplate(rowData)}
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
