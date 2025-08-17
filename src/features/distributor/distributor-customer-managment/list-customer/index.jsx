import React, { useEffect, useState } from "react";
import CustomerTable from "./components/Table";
import AddCustomerModal from "../add-customer";
import CustomerHeading from "./components/Header";
import Filters from "./components/Filters";

function CustomerManagement() {
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState(false);

  // async function addCustomerApi(data) {
  //   setLoading(true);
  //   try {
  //     const response = await addNewCustomerApi(data);
  //     showToast("200", "Customer Added Successfully");
  //     handleCLose();
  //   } catch (error) {
  //     showToast("500", "Failed to Add Server Error");
  //   } finally {
  //     setLoading(false);
  //   }
  // }

  useEffect(() => {
    if (!open) {
      setEdit(false);
    }
  }, [open]);

  return (
    <div>
      <AddCustomerModal
        open={open}
        handleCLose={() => setOpen(false)}
        edit={edit}
      />
      <CustomerHeading setOpen={setOpen} />
      <div className="bg-white border rounded-2">
        <div className="px-20 d-md-flex justify-content-between align-items-center gap-2">
          <h5 className="my-16 fw-600">Customer Listing</h5>
          <Filters />
        </div>
        <CustomerTable setEdit={setEdit} setOpen={setOpen} />
      </div>
    </div>
  );
}

export default CustomerManagement;
