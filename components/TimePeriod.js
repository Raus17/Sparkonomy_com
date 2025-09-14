import React from "react";

const TimePeriod = () => {
  return (
    <div>
      <div className="flex flex-col justify-start items-start p-4 border border-solid border-[#F2F2F2] rounded-lg mb-4">
        <div className="flex flex-row justify-between w-full mb-4">
          <p className="text-gray-500">Time Period</p>
          <p className="text-gray-500">dd:mm:yyyy - dd:mm:yyyy</p>
        </div>
        <div className="flex gap-2">
          {/* Disabled */}
          <button className="px-4 py-2 rounded-full border text-gray-400 border-gray-200 bg-gray-100 cursor-not-allowed">
            1Month
          </button>

          {/* Active */}
          <button className="px-4 py-2 rounded-full border border-indigo-500 text-purple-600 font-medium bg-white shadow-sm">
            3Months
          </button>

          {/* Premium with crown */}
          <button className="px-4 py-2 rounded-full border border-gray-200 text-gray-600 flex items-center gap-1">
            1Year
            <span className="text-pink-500">👑</span>
          </button>

          {/* Custom with calendar */}
          <button className="px-4 py-2 rounded-full border border-gray-200 text-gray-600 flex items-center gap-1">
            📅 Custom
          </button>
        </div>
      </div>
      <div className="flex flex-col justify-start items-start p-4 border border-solid border-[#F2F2F2] rounded-lg mb-4">
        <p className="text-gray-500">Payment Awaited</p>
        <p className="text-[#8134AF]">$25,000</p>
      </div>
      <div className="flex flex-row gap-4">
        <div className="flex flex-col justify-start items-start p-4 border border-solid border-[#F2F2F2] rounded-lg mb-4 w-1/2">
          <p className="text-gray-500">Payment Awaited</p>
          <p className="text-[#8134AF]">$25,000</p>
        </div>
        <div className="flex flex-col justify-start items-start p-4 border border-solid border-[#F2F2F2] rounded-lg mb-4 w-1/2">
          <p className="text-gray-500">Payment Awaited</p>
          <p className="text-[#8134AF]">$25,000</p>
        </div>
      </div>
    </div>
  );
};

export default TimePeriod;
