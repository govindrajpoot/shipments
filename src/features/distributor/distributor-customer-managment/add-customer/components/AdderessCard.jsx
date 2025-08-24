import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Divider,
  Grid,
  IconButton,
  Switch,
  Typography,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export default function AddressCard({
  address,
  index,
  isPrimary,
  onSetPrimary,
  onDelete,
  onEdit,
}) {
  return (
    <Card variant="outlined" sx={{ borderRadius: 2 }}>
      {/* Header */}
      <CardHeader
        title={
          <Typography variant="subtitle1" fontWeight="bold">
            {address.label || `Address ${index + 1}`}
          </Typography>
        }
        sx={{ pb: 0 }}
      />

      <Divider sx={{ borderBottomWidth: 3 }} />

      <CardContent sx={{ pt: 2 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={12}>
            <Typography variant="body" color="textSecondary">
              Address Line
            </Typography>
            <Typography className="fw-500 mt-2">
              {address.addressLine}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="textSecondary">
              City
            </Typography>
            <Typography className="fw-500 mt-2">{address.city}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="textSecondary">
              State
            </Typography>
            <Typography className="fw-500 mt-2">{address.state}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="textSecondary">
              Pincode
            </Typography>
            <Typography className="fw-500 mt-2">{address.pinCode}</Typography>
          </Grid>
        </Grid>
      </CardContent>
      <Divider sx={{ borderBottomWidth: 3 }} />

      {/* Footer with Actions */}
      <Grid
        container
        alignItems="center"
        justifyContent="space-between"
        sx={{ p: 1.5 }}
      >
        <Typography variant="body2" color="textSecondary">
          {
            <Switch
              checked={isPrimary}
              onChange={() => onSetPrimary(index)}
              color="primary"
            />
          }{" "}
          Select Primary Address
        </Typography>
        <div>
          <IconButton
            color="primary"
            size="small"
            onClick={() => onEdit(index)}
          >
            <EditIcon />
          </IconButton>
          <IconButton
            color="error"
            size="small"
            onClick={() => onDelete(index)}
          >
            <DeleteIcon />
          </IconButton>
        </div>
      </Grid>
    </Card>
  );
}
