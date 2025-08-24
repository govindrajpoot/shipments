import React from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button, Chip, Stack } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import PrintIcon from "@mui/icons-material/Print";

const OrderShipmentTable = ({
  handleOpenLabelPrintModal,
  handleOpenCreateShipmentModal,
}) => {
  const shipments = [
    {
      tracking: "H54437102",
      status: "delivered",
      updatedAt: "01/08/2025 18:50:00",
      courier: "dtdc",
      boxes: 5,
      cost: "₹788",
      dispatch: "abc",
      receiver: "Raja",
      address: "Industrial road, bangalore, k...",
      notes: "N/A",
      created: "7/25/2025",
    },
    {
      tracking: "TRK36254482",
      status: "in transit",
      updatedAt: "01/08/2025 20:58:45",
      courier: "dtdc",
      boxes: 1,
      cost: "₹N/A",
      dispatch: "TBD",
      receiver: "Makvel",
      address: "7/2 chandramouli nagar, gu...",
      notes: "N/A",
      created: "7/28/2025",
    },
  ];

  const statusBody = (rowData) => {
    const chipClass =
      rowData.status === "delivered"
        ? "bg-green-2 text-green-14"
        : rowData.status === "in transit"
        ? "bg-purple-2 text-purple-12"
        : "bg-blue-2 text-blue-14";

    return (
      <Chip
        label={rowData.status}
        size="small"
        className={`${chipClass} w-100`}
        variant="soft"
        sx={{ textTransform: "capitalize" }}
      />
    );
  };

  const dispatchBody = (rowData) => (
    <div>
      {rowData.dispatch}→ {rowData.receiver}
    </div>
  );

  const actionBody = () => (
    <Stack direction="column" spacing={1}>
      <Button
        variant="outlined"
        size="small"
        startIcon={<EditIcon />}
        fullWidth
        onClick={handleOpenCreateShipmentModal}
      >
        Edit
      </Button>
      <Button
        variant="outlined"
        size="small"
        startIcon={<PrintIcon />}
        fullWidth
        onClick={handleOpenLabelPrintModal}
      >
        Label
      </Button>
    </Stack>
  );

  return (
    <div className="">
      <h5 className="mb-16 fs-18 fw-500 text-grey-13"> Existing Shipments</h5>
      <DataTable
        value={shipments}
        responsiveLayout="scroll"
        showGridlines
        stripedRows
        className="table-sm bordered-table border"
      >
        <Column field="tracking" header="Tracking #" />
        <Column header="Status" body={statusBody} />
        <Column field="updatedAt" header="Status Updated (IST)" />
        <Column field="courier" header="Courier" />
        <Column field="boxes" header="Boxes" />
        <Column field="cost" header="Cost" />
        <Column header="Dispatch → Receiver" body={dispatchBody} />
        <Column field="address" header="Shipping Address" />
        <Column field="notes" header="Notes" />
        <Column field="created" header="Created" />
        <Column header="Actions" body={actionBody} />
      </DataTable>
    </div>
  );
};

export default OrderShipmentTable;
