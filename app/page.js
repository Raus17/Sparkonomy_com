import Footer from "@/components/Footer";
import AddCard from "../components/AddCard";
import Image from "next/image";
import InvoiceCard from "@/components/InvoiceCard";
import CollapseComponent from "@/components/CollaspeComponent";
import LineBarChart from "@/components/LineBarChart";
import TimePeriod from "@/components/TimePeriod";

export default function Home() {
  return (
    <div className="flex m-5 p-2 pt-2 flex-col gap-2 items-center justify-center">
      <AddCard />
      <p className="text-gray-500">
        Or Upload an existing invoice and set payment reminder
      </p>
      <div className="w-full">
        <TimePeriod />
      </div>
      <div className="w-full">
        <LineBarChart />
      </div>
      <div className="w-full">
        <p className="text-gray-500 text-left w-full">Your Invoices</p>
      </div>
      {/* <CollapseComponent /> */}
      <InvoiceCard
        Name="Client Name"
        due="₹1,25,000, Due: 2024-06-15"
        status="Update Status"
      />
      <InvoiceCard
        Name="Client Name"
        due="₹1,25,000, Due: 2024-06-15"
        status="Unpaid"
      />
      <InvoiceCard
        Name="Income Trend"
        due="₹1,25,000, Due: 2024-06-15"
        status="Disputed"
      />
      <InvoiceCard
        Name="Income Trend"
        due="₹1,25,000, Due: 2024-06-15"
        status="Paid"
      />
      <InvoiceCard
        Name="Income Trend"
        due="₹1,25,000, Due: 2024-06-15"
        status="Paid"
      />
      <InvoiceCard
        Name="Income Trend"
        due="₹1,25,000, Due: 2024-06-15"
        status="Partially Paid"
      />
      <InvoiceCard
        Name="Income Trend"
        due="₹1,25,000, Due: 2024-06-15"
        status="Paid"
      />
      <InvoiceCard
        Name="Income Trend"
        due="₹1,25,000, Due: 2024-06-15"
        status="Overdue"
      />
      <InvoiceCard
        Name="Income Trend"
        due="₹1,25,000, Due: 2024-06-15"
        status="Draft"
      />
      <InvoiceCard
        Name="Income Trend"
        due="₹1,25,000, Due: 2024-06-15"
        status="Paid"
      />
      {/* <Charts/> */}

      <Footer />
    </div>
  );
}
