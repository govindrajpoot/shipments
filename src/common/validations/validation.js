import * as Yup from "yup";
export const orderValidationSchema = Yup.object({
  customerId: Yup.string().required("Customer is required"),
  productInformation: Yup.string().required("Product name is required"),
  quantity: Yup.number()
    .typeError("Quantity must be a number")
    .positive("Quantity must be positive")
    .required("Quantity is required"),
  numberOfBoxes: Yup.number()
    .typeError("Number of boxes must be a number")
    .positive("Must be positive")
    .required("Number of boxes is required"),
  orderDate: Yup.date().nullable().required("Order date is required"),
  weight: Yup.number()
    .typeError("Weight must be a number")
    .positive("Must be positive")
    .required("Weight is required"),
  orderValue: Yup.number()
    .typeError("Order value must be a number")
    .positive("Must be positive")
    .required("Order value is required"),
  dimensions: Yup.object({
    length: Yup.number()
      .typeError("Length must be a number")
      .positive("Must be positive")
      .required("Length is required"),
    width: Yup.number()
      .typeError("Width must be a number")
      .positive("Must be positive")
      .required("Width is required"),
    height: Yup.number()
      .typeError("Height must be a number")
      .positive("Must be positive")
      .required("Height is required"),
  }),
  productDescription: Yup.string().required("Product description is required"),
  specialInstructions: Yup.string().required(
    "Special instructions are required"
  ),
});
