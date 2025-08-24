import React from "react";
import {
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from "@mui/material";

function OrderListingFilters() {
  return (
    <div className="d-md-flex justify-content-end align-items-center gap-2 w-md-35">
      <div className="my-16 w-md-60">
        <TextField
          placeholder="Search By Order ID or Customer"
          variant="outlined"
          size="small"
          fullWidth
        />
      </div>

      <div className="my-16 w-md-40">
        <FormControl variant="outlined" size="small" className="w-100">
          <Select placeholder="Filter By Status" displayEmpty>
            <MenuItem>Filter By Status</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Confirmed">Confirmed</MenuItem>
            <MenuItem value="Processing">Processing</MenuItem>
            <MenuItem value="Completed">Completed</MenuItem>
            <MenuItem value="Cancelled">Cancelled</MenuItem>
          </Select>
        </FormControl>
      </div>
    </div>
  );
}

export default OrderListingFilters;
