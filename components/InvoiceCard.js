import React from "react";

const InvoiceCard = ({ Name, due, status }) => {
  // Function to return styles based on status
  const getStatusStyles = (status) => {
    switch (status) {
      case "Paid":
        return "bg-[#9CEFB8] hover:bg-green-600 text-[#34C759]";
      case "Unpaid":
        return "bg-[#F2F2F2] text-[#999999]";
      case "Overdue":
        return "bg-[#FFB1B1] hover:bg-red-600 text-[#FF2D55]";
      case "Update Status": // default button
        return "bg-[#8134AF] hover:bg-purple-700 text-white";
      case "Partially Paid":
        return "bg-[#FFD580] hover:bg-yellow-600 text-[#FFCC00]";
      default:
        return "bg-gray-400 text-white"; // fallback
    }
  };

  return (
    <div className="border border-solid border-gray-300 rounded-lg p-3 w-full">
      <div className="flex flex-row justify-between items-center">
        {/* Left side (Client name + Due info) */}
        <div className="flex flex-col">
          <p className="font-medium">{Name}</p>
          <p className="text-gray-500 text-sm">{due}</p>
        </div>

        {/* Right side (Status button) */}
        <button
          className={`px-4 py-2 rounded-full text-sm font-medium transition ${getStatusStyles(
            status
          )}`}
        >
          {status}
        </button>
      </div>
    </div>
  );
};

export default InvoiceCard;
