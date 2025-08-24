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

export default function AddCustomer({ open, handleCLose, edit, editId, listCustomerApi }) {
  const showToast = useToast();
  const initialValues = {
    name: "",
    phone: "",
    email: "",
    address: [],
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
      const updatedValues = {
        ...formik.values,
        address: formik.values.address.map((addr, index) => ({
          ...addr,
          primary: index === primaryIndex,
        })),
      };
      addCustomerApi(updatedValues);
    },
  });

  const getCustomerDetail = async (editId) => {
    try {
      const res = await getCustomerDetailApi(editId);

      const apiRes = res?.data;

      const mappedCustomer = {
        name: apiRes?.customer?.name || "",
        phone: apiRes?.customer?.phone || "",
        email: apiRes?.customer?.email || "",
        id: apiRes?.customer?._id || "",
        address:
          apiRes?.addresses?.map((addr, index) => ({
            addressLine: addr?.addressName || "",
            city: addr?.city || "",
            state: addr?.state || "",
            pinCode: addr?.pinCode || "",
            primary: addr?.isPrimary || false,
            id: addr?._id,
          }
          )) || [],
      };
      const primaryIndex = apiRes?.addresses?.findIndex((addr) => addr?.isPrimary);
      setPrimaryIndex(primaryIndex);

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
        : (response = await updateCustomerApi(data, editId));
      listCustomerApi()
      showToast("200", "Customer Update Successfully");
      handleCLose();
    } catch (error) {
      if (error?.response?.data?.message) {
        showToast("400", error?.response?.data?.message);
      }
      else {
        showToast("500", "Failed to Add Server Error");
      }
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
    if (editId) {
      getCustomerDetail(editId);
    }
  }, [editId]);
  useEffect(() => {
    if (!open) {
      setIsEdit(false);
      setCurrentAddress(addressInitial);
      setPrimaryIndex(null);
      formik.resetForm();
    }
  }, [open]);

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
      getCustomerDetail={getCustomerDetail}
    />
  );
}
