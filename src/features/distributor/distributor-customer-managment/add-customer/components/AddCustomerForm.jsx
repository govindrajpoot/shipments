import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
  TextareaAutosize,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import AddressCard from "./AdderessCard";
import { LoadingButton } from "@mui/lab";

export default function AddCustomerForm({
  open,
  handleClose,
  formik,
  currentAddress,
  primaryIndex,
  setPrimaryIndex,
  onAddAddress,
  onDeleteAddress,
  handleAddressChange,
  handleEditAddress,
  isEdit,
  loading,
  edit,
}) {
  const { values, setValues, setFieldValue } = formik;
  return (
    <Dialog open={open} onClose={handleClose} maxWidth="lg" fullWidth>
      <DialogTitle>{!edit ? `Add Customer` : `Update Customer`}</DialogTitle>
      <form onSubmit={formik.handleSubmit}>
        <DialogContent dividers>
          {/* Customer Details */}
          <Grid container spacing={2} mb={2}>
            <Grid item xs={12} sm={4}>
              <TextField
                label="Name"
                variant="outlined"
                size="small"
                {...formik.getFieldProps("name")}
                error={formik.touched.name && Boolean(formik.errors.name)}
                helperText={formik.touched.name && formik.errors.name}
                fullWidth
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                label="Phone"
                variant="outlined"
                size="small"
                {...formik.getFieldProps("phone")}
                error={formik.touched.phone && Boolean(formik.errors.phone)}
                helperText={formik.touched.phone && formik.errors.phone}
                fullWidth
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                label="Email"
                variant="outlined"
                size="small"
                {...formik.getFieldProps("email")}
                error={formik.touched.email && Boolean(formik.errors.email)}
                helperText={formik.touched.email && formik.errors.email}
                fullWidth
              />
            </Grid>
          </Grid>

          {/* Address Fields */}
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12}>
              <TextareaAutosize
                minRows={3}
                placeholder="Address Line"
                style={{
                  width: "100%",
                  padding: "8px 12px",
                  borderRadius: 4,
                  borderColor: "#c4c4c4",
                  borderWidth: 1,
                  borderStyle: "solid",
                  fontFamily: "inherit",
                  fontSize: "0.875rem",
                }}
                onChange={handleAddressChange}
                value={currentAddress?.addressLine || ""}
                name="addressLine"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                label="City"
                variant="outlined"
                size="small"
                onChange={handleAddressChange}
                value={currentAddress?.city || ""}
                fullWidth
                name="city"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                label="State"
                variant="outlined"
                size="small"
                onChange={handleAddressChange}
                value={currentAddress?.state || ""}
                fullWidth
                name="state"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                label="Pincode"
                variant="outlined"
                size="small"
                onChange={handleAddressChange}
                value={currentAddress?.pinCode || ""}
                fullWidth
                name="pinCode"
              />
            </Grid>
            <Grid item xs={12} sm={2}>
              <Button
                variant="contained"
                color="primary"
                startIcon={!isEdit ? <AddIcon /> : null}
                onClick={onAddAddress}
                fullWidth
              >
                {!isEdit ? "Add " : "Update "}
              </Button>
            </Grid>
          </Grid>

          {/* Address Cards */}
          <Grid container spacing={2} mt={2}>
            {values?.address?.map((addr, index) => (
              <Grid item xs={12} sm={6} key={index}>
                <AddressCard
                  address={addr}
                  index={index}
                  isPrimary={primaryIndex === index}
                  onSetPrimary={setPrimaryIndex}
                  onDelete={onDeleteAddress}
                  onEdit={handleEditAddress}
                  isEdit={isEdit}
                />
              </Grid>
            ))}
          </Grid>
        </DialogContent>

        <DialogActions
          sx={{
            position: "sticky",
            bottom: 0,
            backgroundColor: "#fff",
            borderTop: "1px solid #ddd",
            padding: "8px 16px",
            zIndex: 1,
          }}
        >
          <Button
            onClick={handleClose}
            color="secondary"
            disabled={loading}
            className="border-red-10 text-red-10 bg-red-1 mr-16"
          >
            Close
          </Button>

          <LoadingButton
            type="submit"
            variant="contained"
            color="primary"
            loading={loading} // shows loader when true
            className={loading ? null : `bg-primary text-white`}
          >
            Save
          </LoadingButton>
        </DialogActions>
      </form>
    </Dialog>
  );
}
