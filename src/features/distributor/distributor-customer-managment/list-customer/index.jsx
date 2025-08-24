import React, { useEffect, useState } from "react";
import CustomerTable from "./components/Table";
import AddCustomerModal from "../add-customer";
import CustomerHeading from "./components/Header";
import Filters from "./components/Filters";
import { getCustomerListApi } from "@/routes/api-routes/dashboardApiRoutes";
function CustomerManagement() {
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState(false);
  const [editId, setEditId] = useState()
  const [loading, setLoading] = useState(false);
  const [customerList, setCustomerList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  async function listCustomerApi() {
    setLoading(true);
    try {
      const response = await getCustomerListApi(searchTerm);
      setCustomerList(response?.data?.customers || []);
    } catch (error) {
      showToast("500", "Failed to Fetch Server Error");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    listCustomerApi();
  }, [searchTerm]);

  useEffect(() => {
    if (!open) {
      setEdit(false);
      setEditId(null);
    }
  }, [open]);
  console.log("customerList", customerList);

  return (
    <div>
      <AddCustomerModal
        open={open}
        handleCLose={() => setOpen(false)}
        edit={edit}
        listCustomerApi={listCustomerApi}
        editId={editId}

      />
      <CustomerHeading setOpen={setOpen} />
      <div className="bg-white border rounded-2">
        <div className="px-20 d-md-flex justify-content-between align-items-center gap-2">
          <h5 className="my-16 fw-600">Customer Listing</h5>
          <Filters searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>
        <CustomerTable setEdit={setEdit} setOpen={setOpen} customerList={customerList} loading={loading} setEditId={setEditId} />
      </div>
    </div>
  );
}

export default CustomerManagement;
