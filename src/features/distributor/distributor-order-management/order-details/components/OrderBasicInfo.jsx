import React from "react";

function OrderBasicInfo() {
  return (
    <div className="row mb-24">
      <div className="col-md-6 mb-24 border-md-bottom">
        <h5 className="fs-20 mb-24">Order & Customer Information</h5>

        <div className="">
          <div className="d-flex align-items-center mb-8 order-basic-info">
            <p className="fw-600 key">Order Id</p>
            <p className="colon"> : </p>
            <p>SFP000005</p>
          </div>
          <div className="d-flex align-items-center mb-8 order-basic-info">
            <p className="fw-600 key">Customer</p>
            <p className="colon"> : </p>
            <p>MakineniSoftinc</p>
          </div>
          <div className="d-flex align-items-center mb-8 order-basic-info">
            <p className="fw-600 key">Email</p>
            <p className="colon"> : </p>
            <p>ritik@gmail.com</p>
          </div>
          <div className="d-flex align-items-center mb-8 order-basic-info">
            <p className="fw-600 key">Phone</p>
            <p className="colon"> : </p>
            <p>9834552231</p>
          </div>
          <div className="d-flex align-items-center order-basic-info">
            <p className="fw-600 key">Shipping Address</p>
            <p className="colon"> : </p>
            <p>Guntur, AP, India</p>
          </div>
        </div>
      </div>
      <div className="col-md-6 mb-24">
        <h5 className="fs-20 mb-24 border-end">Product & Order Details</h5>

        <div className="">
          <div className="d-flex align-items-center mb-8 order-basic-info">
            <p className="fw-600 key">Products</p>
            <p className="colon"> : </p>
            <p>Mobile Phones</p>
          </div>
          <div className="d-flex align-items-center mb-8 order-basic-info">
            <p className="fw-600 key">Quantity</p>
            <p className="colon"> : </p>
            <p>1</p>
          </div>
          <div className="d-flex align-items-center mb-8 order-basic-info">
            <p className="fw-600 key">Boxes</p>
            <p className="colon"> : </p>
            <p>1</p>
          </div>
          <div className="d-flex align-items-center mb-8 order-basic-info">
            <p className="fw-600 key">Order Date</p>
            <p className="colon"> : </p>
            <p>8 Dec 2022</p>
          </div>
       
        </div>
      </div>{" "}
    </div>
  );
}

export default OrderBasicInfo;
