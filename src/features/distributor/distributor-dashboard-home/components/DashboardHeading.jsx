import React, { useState } from "react";
import { Button, Menu, MenuItem } from "@mui/material";

function Heading() {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (option) => {
    setAnchorEl(null);
    if (option) {
      console.log("Export:", option);
    }
  };

  return (
    <div className="m-0">
      <div className="d-md-flex justify-content-between align-items-center">
        <div className="mb-24">
          <h3 className="m-0">Dashboard</h3>
          <p className="text-grey-12 m-0">
            Real-time analytics and shipment overview
          </p>
        </div>

        <div className="mb-24">
          <Button
            className="primary-button"
            variant="contained"
            onClick={handleClick}
          >
            Export Excel
          </Button>
          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={() => handleClose(null)}
          >
            <MenuItem onClick={() => handleClose("Today")}>Today</MenuItem>
            <MenuItem onClick={() => handleClose("This Week")}>This Week</MenuItem>
            <MenuItem onClick={() => handleClose("This Month")}>This Month</MenuItem>
          </Menu>
        </div>
      </div>
    </div>
  );
}

export default Heading;
