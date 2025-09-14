'use client';
import React from "react";
import { Collapse, Button } from "@mui/material";
import InvoiceCard from "./InvoiceCard";

const CollaspeComponent = () => {
  const [open, setOpen] = React.useState(false);
  
  return (
    <div>
      <Button onClick={() => setOpen(!open)}>
        {open ? "Hide" : "Show"} Content
      </Button>

      <Collapse in={open}>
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
      </Collapse>
    </div>
  );
};

export default CollaspeComponent;
