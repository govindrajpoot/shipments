import React from "react";
import {
  TextField,
  MenuItem,
  Select,
  FormControl,
  Button,
  InputLabel,
  FormHelperText,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import { useNavigate } from "react-router-dom";
import { LoadingButton } from "@mui/lab";

function AddOrderForm({ formik, customerData, loading, id }) {
  const navigate = useNavigate();

  return (
    <form
      onSubmit={formik.handleSubmit}
      className="bg-white border rounded-2 p-20"
    >
      <h5 className="pb-16 border-bottom">
        {!id ? `Add New Order` : `Update Order`}
      </h5>
      <div className="row my-16">
        {/* Customer */}
        <div className="col-md-4 mb-32">
          <InputLabel required>Select Customer</InputLabel>
          <FormControl
            fullWidth
            size="small"
            error={
              formik.touched.customerId && Boolean(formik.errors.customerId)
            }
          >
            <Select
              name="customerId"
              value={formik.values.customerId}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              displayEmpty
            >
              <MenuItem value="" disabled>
                Select Customer
              </MenuItem>
              {customerData?.map((data) => (
                <MenuItem value={data?._id} key={data?._id}>
                  {data?.name}{" "}
                </MenuItem>
              ))}
            </Select>
            <FormHelperText>
              {formik.touched.customerId && formik.errors.customerId}
            </FormHelperText>
          </FormControl>
        </div>

        {/* Product Name */}
        <div className="col-md-4 mb-32">
          <InputLabel required>Product Name</InputLabel>
          <TextField
            fullWidth
            name="productInformation"
            value={formik.values.productInformation}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            variant="outlined"
            placeholder="Enter product name"
            size="small"
            error={
              formik.touched.productInformation &&
              Boolean(formik.errors.productInformation)
            }
            helperText={
              formik.touched.productInformation &&
              formik.errors.productInformation
            }
          />
        </div>

        {/* Quantity */}
        <div className="col-md-4 mb-32">
          <InputLabel required>Quantity</InputLabel>
          <TextField
            fullWidth
            name="quantity"
            type="number"
            value={formik.values.quantity}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            variant="outlined"
            placeholder="Enter quantity"
            size="small"
            error={formik.touched.quantity && Boolean(formik.errors.quantity)}
            helperText={formik.touched.quantity && formik.errors.quantity}
          />
        </div>

        {/* Number of Boxes */}
        <div className="col-md-4 mb-32">
          <InputLabel required>Number of Boxes</InputLabel>
          <TextField
            fullWidth
            name="numberOfBoxes"
            type="number"
            value={formik.values.numberOfBoxes}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            variant="outlined"
            placeholder="Enter number of boxes"
            size="small"
            error={
              formik.touched.numberOfBoxes &&
              Boolean(formik.errors.numberOfBoxes)
            }
            helperText={
              formik.touched.numberOfBoxes && formik.errors.numberOfBoxes
            }
          />
        </div>

        {/* Order Date */}
        <div className="col-md-4 mb-32">
          <InputLabel required>Order Date</InputLabel>
          <DatePicker
            value={formik.values.orderDate}
            onChange={(date) => formik.setFieldValue("orderDate", date)}
            onBlur={() => formik.setFieldTouched("orderDate", true)}
            format="DD-MM-YYYY"
            slotProps={{
              textField: {
                size: "small",
                fullWidth: true,
                placeholder: "Select order date",
                error:
                  formik.touched.orderDate && Boolean(formik.errors.orderDate),
                helperText: formik.touched.orderDate && formik.errors.orderDate,
              },
            }}
          />
        </div>

        {/* Weight */}
        <div className="col-md-4 mb-32">
          <InputLabel required>Weight</InputLabel>
          <TextField
            fullWidth
            name="weight"
            type="number"
            value={formik.values.weight}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            variant="outlined"
            placeholder="Enter Weight"
            size="small"
            error={formik.touched.weight && Boolean(formik.errors.weight)}
            helperText={formik.touched.weight && formik.errors.weight}
          />
        </div>

        {/* Order Value */}
        <div className="col-md-4 mb-32">
          <InputLabel required>Order Value</InputLabel>
          <TextField
            fullWidth
            name="orderValue"
            type="number"
            value={formik.values.orderValue}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            variant="outlined"
            placeholder="Enter order value"
            size="small"
            error={
              formik.touched.orderValue && Boolean(formik.errors.orderValue)
            }
            helperText={formik.touched.orderValue && formik.errors.orderValue}
          />
        </div>

        {/* Dimensions */}
        <div className="col-md-4 mb-32">
          <InputLabel required>Dimensions (cm)</InputLabel>
          <div className="d-flex gap-8">
            {["length", "width", "height"].map((field) => (
              <TextField
                key={field}
                name={`dimensions.${field}`}
                type="number"
                value={formik.values.dimensions[field]}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                size="small"
                error={
                  formik.touched.dimensions?.[field] &&
                  Boolean(formik.errors.dimensions?.[field])
                }
                helperText={
                  formik.touched.dimensions?.[field] &&
                  formik.errors.dimensions?.[field]
                }
              />
            ))}
          </div>
        </div>

        {/* Product Description */}
        <div className="col-md-12 mb-32">
          <InputLabel required>Product Description</InputLabel>
          <TextField
            fullWidth
            multiline
            rows={3}
            name="productDescription"
            value={formik.values.productDescription}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            variant="outlined"
            size="small"
            error={
              formik.touched.productDescription &&
              Boolean(formik.errors.productDescription)
            }
            helperText={
              formik.touched.productDescription &&
              formik.errors.productDescription
            }
          />
        </div>

        {/* Special Instructions */}
        <div className="col-md-12 mb-32">
          <InputLabel required>Special Instruction</InputLabel>
          <TextField
            fullWidth
            multiline
            rows={3}
            name="specialInstructions"
            value={formik.values.specialInstructions}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            variant="outlined"
            size="small"
            error={
              formik.touched.specialInstructions &&
              Boolean(formik.errors.specialInstructions)
            }
            helperText={
              formik.touched.specialInstructions &&
              formik.errors.specialInstructions
            }
          />
        </div>
      </div>

      {/* Actions */}
      <div className="d-flex justify-content-end mb-24 position-sticky bottom-0 bg-white py-16 border-top">
        <Button
          className="border-red-10 text-red-10 bg-red-1 mr-16"
          variant="outlined"
          onClick={() => navigate(-1)}
          disabled={loading}
        >
          Cancel
        </Button>

        <LoadingButton
          type="submit"
          className={loading ? null : `bg-primary text-white`}
          variant="contained"
          loading={loading}
          loadingPosition="center"
        >
          {id ? `Update Order` : `Create Order`}
        </LoadingButton>
      </div>
    </form>
  );
}

export default AddOrderForm;
