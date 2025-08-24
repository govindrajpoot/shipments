import React from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

const ShipmentStatusPieChart = () => {
  const breakdown = [
    { label: "Delivered", value: "₹12,000.00", count: 5, color: "#FFF2E0" },
    { label: "In Transit", value: "₹7,000.00", count: 4, color: "#C0C9EE" },
    { label: "Pending", value: "₹2,500.00", count: 2, color: "#A2AADB" },
    { label: "Cancelled", value: "₹500.00", count: 1, color: "#898AC4" },
  ];

  const totalCount = breakdown.reduce((acc, item) => acc + item.count, 0);

  const data = {
    labels: breakdown.map((b) => b.label),
    datasets: [
      {
        label: "Shipments",
        data: breakdown.map((b) => b.count),
        backgroundColor: breakdown.map((b) => b.color),
        borderWidth: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.label}: ${ctx.raw}`,
        },
      },
    },
  };

  return (
    <div className="bg-white p-20 h-100 border-shadow rounded-2">
      <div className="mb-24">
        <h5>Shipment Status Distribution</h5>
        <p className="m-0 fs-14 text-grey-12">Shipments processed by day</p>
      </div>
      <div className="row align-items-center mt-48">
        {/* Pie Chart */}
        <div className="col-md-5 text-center">
          <div style={{ width: "260px", height: "260px", margin: "0 auto" }}>
            <Pie data={data} options={options} />
          </div>
        </div>

        {/* Table */}
        <div className="col-md-7">
          <table className="table table-bordered text-center">
            <thead className="table-light">
              <tr>
                <th className="fw-500 bg-grey-2">Status</th>
                <th className="fw-500 bg-grey-2">Value</th>
                <th className="fw-500 bg-grey-2">Count</th>
              </tr>
            </thead>
            <tbody>
              {breakdown.map((item, index) => (
                <tr key={index}>
                  <td className="text-start border-bottom">
                    <span
                      className="me-2 d-inline-block rounded-circle"
                      style={{
                        width: "10px",
                        height: "10px",
                        backgroundColor: item.color,
                      }}
                    ></span>
                    {item.label}
                  </td>
                  <td className="border-bottom">{item.value}</td>
                  <td className="border-bottom">{item.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ShipmentStatusPieChart;
