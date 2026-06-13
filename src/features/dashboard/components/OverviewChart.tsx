"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

const data = [
  { name: "T2", nhap: 400, xuat: 240 },
  { name: "T3", nhap: 300, xuat: 139 },
  { name: "T4", nhap: 200, xuat: 480 },
  { name: "T5", nhap: 278, xuat: 390 },
  { name: "T6", nhap: 189, xuat: 480 },
  { name: "T7", nhap: 239, xuat: 380 },
  { name: "CN", nhap: 349, xuat: 430 },
];

export function OverviewChart() {
  return (
    <Card className="col-span-full lg:col-span-2 border-none shadow-sm bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-lg font-heading">Lưu lượng Nhập / Xuất (Tuần)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis 
                dataKey="name" 
                stroke="#888888" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
              />
              <YAxis 
                stroke="#888888" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
                tickFormatter={(value) => `${value}`} 
              />
              <Tooltip 
                cursor={{ fill: 'transparent' }}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="nhap" name="Nhập kho" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="xuat" name="Xuất kho" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
