import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginAuthentication from "@/features/auth/login-authentication";
import ResetPassword from "@/features/auth/reset-password";
import DistributorDashboardHomepage from "@/pages/distributor-pages/DistributorDashboardHomepage";
import ShipmentManagementHomepage from "@/pages/distributor-pages/ShipmentManagementHomepage";
import OrderListingPage from "@/pages/distributor-pages/OrderListingPage";
import AddOrderPage from "@/pages/distributor-pages/AddOrderPage";
import OrderDetailPage from "@/pages/distributor-pages/OrderDetailPage";
import CustomerManagmentPage from "@/pages/distributor-pages/CustomerManagmentPage";
import PrivateRoute from "./PrivateRoute";

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<LoginAuthentication />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Protected routes */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <DistributorDashboardHomepage />
            </PrivateRoute>
          }
        />
        <Route
          path="/distributor/dashboard-homepage"
          element={
            <PrivateRoute>
              <DistributorDashboardHomepage />
            </PrivateRoute>
          }
        />
        <Route
          path="/distributor/shipment-tracking"
          element={
            <PrivateRoute>
              <ShipmentManagementHomepage />
            </PrivateRoute>
          }
        />
        <Route
          path="/distributor/orders"
          element={
            <PrivateRoute>
              <OrderListingPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/distributor/orders/add-order"
          element={
            <PrivateRoute>
              <AddOrderPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/distributor/orders/edit-order/:id"
          element={
            <PrivateRoute>
              <AddOrderPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/distributor/orders/order-details"
          element={
            <PrivateRoute>
              <OrderDetailPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/distributor/customer-management"
          element={
            <PrivateRoute>
              <CustomerManagmentPage />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
