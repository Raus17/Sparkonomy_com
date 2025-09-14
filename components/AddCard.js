import React from "react";
import Image from "next/image";

const AddCard = () => {
  return (
    <div className="bg-[#F2F2F2] h-auto w-[484px] rounded-[10px] p-4 flex flex-col gap-4">
      <div className="flex flex-col items-center justify-center">
        <Image src="/frame.svg" alt="plus" width={75} height={75} />
        <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-400 font-bold text-2xl">
          Create New Invoice
        </h1>
        <p className="text-center text-gray-500">
          Start by creating and sending new invoice
        </p>
      </div>
    </div>
  );
};

export default AddCard;
