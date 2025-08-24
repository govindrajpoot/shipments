import { Button } from "@mui/material";
import React from "react";
import { useNavigate } from "react-router-dom";

function CustomerHeading({ setOpen }) {
  const navigate = useNavigate();

  return (
    <div className="m-0">
      <div className="d-md-flex justify-content-between align-items-center">
        <div className="mb-24">
          <h3 className="m-0">Customer Management</h3>
        </div>

        <div className="mb-24">
          <Button
            className="primary-button"
            variant="contained"
            onClick={() => setOpen(true)}
          >
            Add New Customer
          </Button>
        </div>
      </div>
    </div>
  );
}

export default CustomerHeading;
