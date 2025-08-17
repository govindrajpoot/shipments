// AddCustomerMaster.jsx
import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import AddCustomerForm from "./components/AddCustomerForm";
import {
  addNewCustomerApi,
  getCustomerDetailApi,
  updateCustomerApi,
} from "@/routes/api-routes/dashboardApiRoutes";
import { useToast } from "@/hooks/useToast";

export default function AddCustomer({ open, handleCLose, edit }) {
  const showToast = useToast();
  const initialValues = {
    name: "",
    phone: "",
    email: "",
    address: [
      {
        addressLine: "",
        city: "",
        state: "",
        pinCode: "",
        primary: false,
      },
    ],
  };

  const addressInitial = {
    addressLine: "",
    city: "",
    state: "",
    pinCode: "",
    primary: false,
  };
  const [loading, setLoading] = useState(false);
  const [currentAddress, setCurrentAddress] = useState(addressInitial);
  const [primaryIndex, setPrimaryIndex] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const formik = useFormik({
    initialValues,
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      phone: Yup.string()
        .matches(/^[0-9]{10}$/, "Enter valid phone number")
        .required("Phone is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
    }),
    onSubmit: () => {
      if (formik.values.address.length === 0) {
        alert("Please add at least one address");
        return;
      }
      if (primaryIndex === null) {
        alert("Please select a primary address");
        return;
      }

      addCustomerApi(values);
    },
  });

  const getCustomerDetail = async () => {
    try {
      const res = await getCustomerDetailApi();

      const apiRes = res?.data;

      const mappedCustomer = {
        name: apiRes?.customer?.name || "",
        phone: apiRes?.customer?.phone || "",
        email: apiRes?.customer?.email || "",
        id: apiRes?.customer?._id || "",
        address:
          apiRes?.addresses?.map((addr) => ({
            addressLine: addr?.addressName || "",
            city: addr?.city || "",
            state: addr?.state || "",
            pinCode: addr?.pinCode || "",
            primary: addr?.isPrimary || false,
            id: addr?._id,
          })) || [],
      };

      formik?.setValues(mappedCustomer);
    } catch (err) {
      showToast(500, "Server Error Please try again later");
    }
  };

  async function addCustomerApi(data) {
    setLoading(true);
    let response;
    try {
      !edit
        ? (response = await addNewCustomerApi(data))
        : (response = await updateCustomerApi(data));
      showToast("200", "Customer Added Successfully");
      handleCLose();
    } catch (error) {
      showToast("500", "Failed to Add Server Error");
    } finally {
      setLoading(false);
    }
  }

  const { values, setFieldValue } = formik;

  const handleAddAddress = () => {
    if (
      !currentAddress.addressLine ||
      !currentAddress.city ||
      !currentAddress.state ||
      !currentAddress.pinCode
    ) {
      alert("Please fill all address fields");
      return;
    }

    let updatedAddresses = [...values.address];

    if (isEdit && editIndex !== null) {
      updatedAddresses[editIndex] = currentAddress;
      setIsEdit(false);
      setEditIndex(null);
    } else {
      updatedAddresses.push(currentAddress);
      if (primaryIndex === null) setPrimaryIndex(0);
    }

    setFieldValue("address", updatedAddresses);
    setCurrentAddress(addressInitial);
  };

  const handleDeleteAddress = (index) => {
    const updated = values.address.filter((_, i) => i !== index);
    setFieldValue("address", updated);

    if (index === primaryIndex) {
      setPrimaryIndex(updated.length ? 0 : null);
    } else if (index < primaryIndex) {
      setPrimaryIndex((prev) => prev - 1);
    }
  };

  const handleEditAddress = (index) => {
    setIsEdit(true);
    setEditIndex(index);
    setCurrentAddress(values.address[index]);
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setCurrentAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  useEffect(() => {
    if (edit) {
      getCustomerDetail();
    }
  }, [edit]);

  return (
    <AddCustomerForm
      open={open}
      handleClose={handleCLose}
      formik={formik}
      addresses={values.address}
      currentAddress={currentAddress}
      primaryIndex={primaryIndex}
      setPrimaryIndex={setPrimaryIndex}
      onAddAddress={handleAddAddress}
      onDeleteAddress={handleDeleteAddress}
      handleAddressChange={handleAddressChange}
      handleEditAddress={handleEditAddress}
      isEdit={isEdit}
      loading={loading}
      edit={edit}
    />
  );
}
