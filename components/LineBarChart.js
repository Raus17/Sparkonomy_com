'use client';
import React from 'react';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, ReferenceLine } from 'recharts';

const data = [
  { month: 'Jan', income: 3500, momGrowth: 0 },
  { month: 'Feb', income: 4800, momGrowth: 37 },
  { month: 'Mar', income: 6800, momGrowth: 42 },
  { month: 'Apr', income: 3200, momGrowth: -53 },
  { month: 'May', income: 5200, momGrowth: 63 },
  { month: 'Jun', income: 3800, momGrowth: -27 }
];

// Custom bar shape for rounded corners
const RoundedBar = (props) => {
  const { fill, x, y, width, height } = props;
  const radius = 4;
  
  return (
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      fill={fill}
      rx={radius}
      ry={radius}
    />
  );
};

const IncomeTrendChart = () => {
  // Custom tick formatter for income (left Y-axis)
  const formatIncome = (value) => `$${value / 1000}k`;
  
  // Custom tick formatter for growth (right Y-axis)
  const formatGrowth = (value) => `${value}%`;

  return (
    <div style={{ 
      padding: '24px', 
      backgroundColor: '#fafafa',
      borderRadius: '12px',
      border: '1px solid #f0f0f0',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <h2 style={{ 
        fontWeight: 600, 
        color: '#333',
        margin: '0 0 8px 0',
        fontSize: '20px'
      }}>
        Income Trend
      </h2>
      
      <p style={{ 
        color: '#666', 
        margin: '0 0 32px 0',
        fontSize: '14px',
        fontWeight: 400
      }}>
        Your monthly income and growth for the last 6 months.
      </p>

      <div style={{ width: '100%', height: '350px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 20, right: 60, bottom: 40, left: 20 }}
          >
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="#e8e8e8"
              horizontal={true}
              vertical={false}
            />
            
            {/* Reference line at 0% growth */}
            <ReferenceLine 
              yAxisId="growth"
              y={0} 
              stroke="#9c27b0" 
              strokeWidth={2}
              strokeDasharray="5 5"
            />
            
            <XAxis 
              dataKey="month" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#666', fontSize: 12 }}
              dy={10}
            />
            
            {/* Left Y-axis for income */}
            <YAxis 
              yAxisId="income"
              orientation="left"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#666', fontSize: 12 }}
              tickFormatter={formatIncome}
              domain={[0, 8000]}
              ticks={[0, 2000, 4000, 6000, 8000]}
            />
            
            {/* Right Y-axis for growth */}
            <YAxis 
              yAxisId="growth"
              orientation="right"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#666', fontSize: 12 }}
              tickFormatter={formatGrowth}
              domain={[-100, 100]}
              ticks={[-100, -50, 0, 50, 100]}
            />
            
            {/* Income bars */}
            <Bar 
              yAxisId="income"
              dataKey="income" 
              fill="#9c27b0"
              shape={<RoundedBar />}
              barSize={60}
            />
            
            {/* Growth line */}
            <Line 
              yAxisId="growth"
              type="monotone" 
              dataKey="momGrowth" 
              stroke="#d32f2f" 
              strokeWidth={3}
              dot={{ fill: '#d32f2f', strokeWidth: 0, r: 4 }}
              activeDot={{ r: 6, fill: '#d32f2f' }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-8 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-4 h-3 bg-purple-600 rounded-sm" />
          <span className="text-sm text-gray-600 font-medium">
            income
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-red-600 rounded-sm" />
          <span className="text-sm text-gray-600 font-medium">
            momGrowth
          </span>
        </div>
      </div>
    </div>
  );
};

export default IncomeTrendChart;