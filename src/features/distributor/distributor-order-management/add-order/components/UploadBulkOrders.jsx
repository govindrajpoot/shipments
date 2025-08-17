import React from "react";
import { Button } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DownloadIcon from "@mui/icons-material/Download";

function UploadBulkOrders() {
  return (
    <div className="bg-white border rounded-2 p-20 upload-bulk-orders w-md-75 mx-auto">
      <h5 className="pb-16 d-flex align-items-center mb-24">
        <span className="me-2">📥</span> Upload Orders from Excel
      </h5>

      <div className="mb-24">
        <label className="form-label fs-14 mb-1">Select Excel File</label>
        <input type="file" accept=".xlsx,.xls" className="form-control" />
        <div className="text-grey-12 fs-13">Supported formats: .xlsx, .xls</div>
      </div>

      <div className="d-flex gap-2 pb-16 mb-16 border-bottom border-2">
        <Button variant="outlined" startIcon={<DownloadIcon />} size="small">
          Download Template
        </Button>
        <Button
          variant="contained"
          startIcon={<CloudUploadIcon />}
          size="small"
        >
          Upload Orders
        </Button>
      </div>

      <div>
        <h6 className="mb-12">Excel Format Requirements:</h6>
        <ul className="pl-16 requirement-list">
        <li>
    <span className="field-label">customer_name (required)</span>
    <span className="field-colon">:</span>
    Customer name
  </li>
  <li>
    <span className="field-label">customer_email (optional)</span>
    <span className="field-colon">:</span>
    Customer email
  </li>
  <li>
    <span className="field-label">product_name (required)</span>
    <span className="field-colon">:</span>
    Product name
  </li>
  <li>
    <span className="field-label">product_description (optional)</span>
    <span className="field-colon">:</span>
    Product description
  </li>
  <li>
    <span className="field-label">quantity (required)</span>
    <span className="field-colon">:</span>
    Number of items
  </li>
  <li>
    <span className="field-label">number_of_boxes (optional)</span>
    <span className="field-colon">:</span>
    Number of boxes (default: 1)
  </li>
  <li>
    <span className="field-label">order_date (optional)</span>
    <span className="field-colon">:</span>
    Order date (YYYY-MM-DD format)
  </li>
  <li>
    <span className="field-label">weight_kg (optional)</span>
    <span className="field-colon">:</span>
    Weight in kilograms
  </li>
  <li>
    <span className="field-label">dimensions (optional)</span>
    <span className="field-colon">:</span>
    Package dimensions
  </li>
  <li>
    <span className="field-label">order_value (optional)</span>
    <span className="field-colon">:</span>
    Order value in rupees
  </li>
  <li>
    <span className="field-label">special_instructions (optional)</span>
    <span className="field-colon">:</span>
    Special instructions
  </li>
        </ul>
        <div className="text-muted">
          <i>Note:</i> If a customer doesn't exist, it will be created
          automatically.
        </div>
      </div>
    </div>
  );
}

export default UploadBulkOrders;
