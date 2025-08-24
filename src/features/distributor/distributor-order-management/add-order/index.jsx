import React, { useEffect, useState } from "react";
import { Tab, Tabs, Collapse, Button } from "@mui/material";
import AddOrderForm from "./components/AddOrderForm";
import BreadCrumb from "@/common/ui/BreadCrumb";
import UploadBulkOrders from "./components/UploadBulkOrders";
import { orderValidationSchema } from "@/common/validations/validation";
import { useFormik } from "formik";
import dayjs from "dayjs";
import {
  addNewOrderAPI,
  customersDropdownApi,
  getOrderDetailByIdAPI,
  updateOrderAPI,
} from "@/routes/api-routes/dashboardApiRoutes";
import { useToast } from "@/hooks/useToast";
import { useNavigate, useParams } from "react-router-dom";

function AddOrder() {
  const [tab, setTab] = useState(0);
  const [loading, setLoading] = useState(false);
  const [customerData, setCustomerData] = useState([]);
  const showToast = useToast();
  const navigate = useNavigate();
  const handleTabChange = (_, newValue) => {
    setTab(newValue);
  };
  const { id } = useParams();

  const formik = useFormik({
    initialValues: {
      customerId: "",
      productInformation: "",
      quantity: "",
      numberOfBoxes: "",
      orderDate: dayjs(),
      weight: "",
      orderValue: "",
      productDescription: "",
      dimensions: {
        length: "",
        width: "",
        height: "",
      },
      specialInstructions: "",
    },
    validationSchema: orderValidationSchema,
    onSubmit: (values) => {
      const payload = {
        ...values,
        orderDate: values.orderDate
          ? dayjs(values.orderDate).format("DD-MM-YYYY")
          : null,
        quantity: Number(values.quantity),
        numberOfBoxes: Number(values.numberOfBoxes),
        weight: Number(values.weight),
        orderValue: Number(values.orderValue),
        dimensions: {
          length: Number(values.dimensions.length),
          width: Number(values.dimensions.width),
          height: Number(values.dimensions.height),
        },
      };
      addNewOrderOnServer(payload);
    },
  });

  const addNewOrderOnServer = async (payload) => {
    setLoading(true);
    let res;
    try {
      !id
        ? (res = await addNewOrderAPI({
            ...payload,
          }))
        : (res = await updateOrderAPI({ ...payload }));
      showToast(200, "Order Added Successfully");
      navigate(-1);
    } catch (err) {
      console.log("err", err);
      showToast(500, "Something Went Wrong.Please try again");
    } finally {
      setLoading(false);
    }
  };

  const getOrderDetail = async () => {
    try {
      const res = await getOrderDetailByIdAPI({ id });
      const apiRes = res?.data?.order;
      const mappedOrder = {
        customerId: apiRes.customerId?._id || "",
        productInformation: apiRes.productInformation || "",
        quantity: apiRes.quantity || "",
        numberOfBoxes: apiRes.numberOfBoxes || "",
        orderDate: apiRes.orderDate
          ? dayjs(apiRes.orderDate, "DD-MM-YYYY")
          : dayjs(),
        weight: apiRes.weight || "",
        orderValue: apiRes.orderValue || "",
        productDescription: apiRes.productDescription || "",
        dimensions: {
          length: apiRes.dimensions?.length || "",
          width: apiRes.dimensions?.width || "",
          height: apiRes.dimensions?.height || "",
        },
        specialInstructions: apiRes.specialInstructions || "",
        id: apiRes._id || "",
      };
      formik?.setValues(mappedOrder);
    } catch (err) {
      showToast(500, "Server Error Plese try again later");
    }
  };
  const customerDropdown = async () => {
    try {
      const res = await customersDropdownApi();
      setCustomerData(res?.data?.customers);
    } catch (err) {
      showToast(500, "Server Error Plese try again later");
    }
  };
  useEffect(() => {
    customerDropdown();
  }, []);
  useEffect(() => {
    if (id) {
      getOrderDetail();
    }
  }, []);

  return (
    <div className="add-new-order">
      <div className="mb-24">
        <BreadCrumb
          value={[
            { title: "Order Management", url: "/distributor/orders" },
            !id
              ? { title: "Add New Order", url: "#" }
              : { title: "Update Order", url: "#" },
          ]}
        />
      </div>

      <div className="tab-switcher mt-20 w-md-46">
        <Tabs
          value={tab}
          onChange={handleTabChange}
          centered
          TabIndicatorProps={{ style: { display: "none" } }}
        >
          <Tab label="Manual Entry" />
          <Tab label="Bulk Upload" />
        </Tabs>
      </div>

      <div className="form-section">
        <div className="form-wrapper">
          <Collapse in={tab === 0}>
            <AddOrderForm
              formik={formik}
              customerData={customerData}
              loading={loading}
              id={id}
            />
          </Collapse>

          <Collapse in={tab === 1}>
            <UploadBulkOrders />
          </Collapse>
        </div>
      </div>
    </div>
  );
}

export default AddOrder;
