import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp } from 'lucide-react';

const RevenueDashboard = () => {
  
  // Sample data for the chart
  const data = [
    { month: 'Jan', website: 50, ecommerce: 30, store: 25 },
    { month: 'Feb', website: 45, ecommerce: 45, store: 30 },
    { month: 'Mar', website: 60, ecommerce: 48, store: 35 },
    { month: 'Apr', website: 55, ecommerce: 35, store: 28 },
    { month: 'May', website: 50, ecommerce: 40, store: 32 },
    { month: 'Jun', website: 90, ecommerce: 55, store: 45 },
    { month: 'Jul', website: 80, ecommerce: 45, store: 38 },
    { month: 'Aug', website: 55, ecommerce: 35, store: 28 },
    { month: 'Sep', website: 65, ecommerce: 42, store: 32 },
    { month: 'Oct', website: 80, ecommerce: 35, store: 30 },
    { month: 'Nov', website: 90, ecommerce: 52, store: 42 },
    { month: 'Dec', website: 95, ecommerce: 45, store: 35 },
  ];

  const stats = [
    { 
      label: 'Website', 
      value: '$37,802', 
      change: '0.56%',
      color: '#8b5cf6'
    },
    { 
      label: 'E-commerce', 
      value: '$28,305', 
      change: '0.56%',
      color: '#f97316'
    },
    { 
      label: 'Store', 
      value: '$28,305', 
      change: '0.56%',
      color: '#3b82f6'
    },
  ];

  return (
    <div className="w-full  ">
      <Card className="min-w-full">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-2xl font-bold">Revenue</CardTitle>
           
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {stats.map((stat, index) => (
              <div key={index} className="flex items-start gap-3">
                <div 
                  className="w-2 h-2 rounded-full mt-2" 
                  style={{ backgroundColor: stat.color }}
                />
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <div className="flex items-center gap-1 text-green-600">
                      <TrendingUp className="w-4 h-4" />
                      <span className="text-sm font-medium">{stat.change}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardHeader>

        <CardContent>
          <ResponsiveContainer width="100%" height={400} className='bg-gray-100'>
            <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorWebsite" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.05}/>
                </linearGradient>
                <linearGradient id="colorEcommerce" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0.05}/>
                </linearGradient>
                <linearGradient id="colorStore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.05}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="month" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9ca3af', fontSize: 12 }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9ca3af', fontSize: 12 }}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  padding: '8px 12px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="website" 
                stroke="#8b5cf6" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorWebsite)" 
              />
              <Area 
                type="monotone" 
                dataKey="ecommerce" 
                stroke="#f97316" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorEcommerce)" 
              />
              <Area 
                type="monotone" 
                dataKey="store" 
                stroke="#3b82f6" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorStore)" 
              />
            </AreaChart>

          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default RevenueDashboard;