import React from "react";
import { BiCube } from "react-icons/bi";
import { FaRegClock } from "react-icons/fa";
import { MdOutlineLocalShipping } from "react-icons/md";
import { MdLocationPin } from "react-icons/md";
import { FaUserFriends } from "react-icons/fa";
import { MdOutlineTrendingUp } from "react-icons/md";

function StatsOverview() {
  const data = [
    {
      title: "Total Orders",
      icon: <BiCube className="fs-14 text-blue-14" />,
      count: "10,000",
      label: "Orders",
    },
    {
      title: "Today's Orders",
      icon: <FaRegClock className="fs-14 text-blue-8" />,
      count: "10,000",
      label: "Orders placed today",
    },
    {
      title: "Pending Shipments",
      icon: <MdOutlineLocalShipping className="fs-14 text-yellow-8" />,
      count: "10,000",
      label: "In progress",
    },
    {
      title: "Pending Deliveries",
      icon: <MdLocationPin className="fs-14 text-purple-4" />,
      count: "10,000",
      label: "Awaiting delivery",
    },
    {
      title: "Delivered Today",
      icon: <MdOutlineTrendingUp className="fs-14 text-green-8" />,
      count: "10,000",
      label: "Completed today",
    },
    {
      title: "Total Customers",
      icon: <FaUserFriends className="fs-14 text-yellow-14" />,
      count: "10,000",
      label: "Active Customers",
    },
  ];

  return (
    <div className="mt-20">
      <div className="row">
        {data.map((item, index) => (
          <div className="col-md-2 mb-16">
            <StatCard key={index} item={item} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default StatsOverview;

function StatCard({ item, index }) {
  return (
    <>
      <div className="bg-white rounded-2 border-shadow" key={index}>
        <div className="p-20">
          <div className="d-flex align-items-center justify-content-between mb-24">
            <h5 className="fw-400 fs-16">{item.title}</h5>
            {item.icon}
          </div>

          <div>
            <h5 className="fw-600">{item.count}</h5>
            <p className="text-grey-12 fs-12">{item.label}</p>
          </div>
        </div>
      </div>
    </>
  );
}
