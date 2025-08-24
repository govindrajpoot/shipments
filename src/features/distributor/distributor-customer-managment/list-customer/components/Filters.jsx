import React from "react";
import {
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from "@mui/material";

function Filters({ searchTerm, setSearchTerm }) {
  console.log("searchTerm", searchTerm);  
  return (
    <div className="d-md-flex justify-content-end align-items-center gap-2 w-md-35">
      <div className="my-16 w-md-60">
        <TextField
          placeholder="Search By Order ID or Customer"
          variant="outlined"
          size="small"
          fullWidth
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}

        />
      </div>
    </div>
  );
}

export default Filters;
