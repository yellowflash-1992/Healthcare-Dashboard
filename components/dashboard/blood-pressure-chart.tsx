"use client";

import { useState } from "react";
import { ChevronDown, ArrowUp, ArrowDown } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function getBPData(patientId: string, range: string) {
  const dataMap: Record<string, { month: string; systolic: number; diastolic: number }[]> = {
    "Last 6 months": [
      { month: "Oct 2025", systolic: 118, diastolic: 78 },
      { month: "Nov 2025", systolic: 125, diastolic: 82 },
      { month: "Dec 2025", systolic: 130, diastolic: 85 },
      { month: "Jan 2026", systolic: 142, diastolic: 90 },
      { month: "Feb 2026", systolic: 138, diastolic: 88 },
      { month: "Mar 2026", systolic: 160, diastolic: 60 },
    ],
    "Last 3 months": [
      { month: "Jan 2026", systolic: 142, diastolic: 90 },
      { month: "Feb 2026", systolic: 138, diastolic: 88 },
      { month: "Mar 2026", systolic: 160, diastolic: 60 },
    ],
    "Last 12 months": [
      { month: "Apr 2025", systolic: 115, diastolic: 75 },
      { month: "May 2025", systolic: 120, diastolic: 78 },
      { month: "Jun 2025", systolic: 122, diastolic: 80 },
      { month: "Jul 2025", systolic: 118, diastolic: 76 },
      { month: "Aug 2025", systolic: 125, diastolic: 82 },
      { month: "Sep 2025", systolic: 128, diastolic: 84 },
      { month: "Oct 2025", systolic: 118, diastolic: 78 },
      { month: "Nov 2025", systolic: 125, diastolic: 82 },
      { month: "Dec 2025", systolic: 130, diastolic: 85 },
      { month: "Jan 2026", systolic: 142, diastolic: 90 },
      { month: "Feb 2026", systolic: 138, diastolic: 88 },
      { month: "Mar 2026", systolic: 160, diastolic: 60 },
    ],
  };

  return dataMap[range] || dataMap["Last 6 months"];
}

function getLatestReading(data: { month: string; systolic: number; diastolic: number }[]) {
  return data[data.length - 1];
}

function getAverage(data: { month: string; systolic: number; diastolic: number }[], key: "systolic" | "diastolic") {
  const total = data.reduce((sum, item) => sum + item[key], 0);
  return Math.round(total / data.length);
}

interface BPChartProps {
  patientId: string;
}

export default function BloodPressureChart({ patientId }: BPChartProps) {
  const [selectedRange, setSelectedRange] = useState("Last 6 months");
  const data = getBPData(patientId, selectedRange);
  const latest = getLatestReading(data);
  const avgSystolic = getAverage(data, "systolic");
  const avgDiastolic = getAverage(data, "diastolic");

  const systolicHigher = latest.systolic > avgSystolic;
  const diastolicLower = latest.diastolic < avgDiastolic;

  return (
    <div className="rounded-2xl overflow-hidden border-2 border-purple-100 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-5 pb-1">
        <h2 className="text-xl font-bold text-gray-800">Diagnosis History</h2>
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 bg-white/80 backdrop-blur px-3 py-1.5 rounded-lg border border-purple-200 shadow-sm">
            <span>{selectedRange}</span>
            <ChevronDown className="h-4 w-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setSelectedRange("Last 3 months")}>
              Last 3 months
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSelectedRange("Last 6 months")}>
              Last 6 months
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSelectedRange("Last 12 months")}>
              Last 12 months
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Chart and Legend */}
      <div className="flex items-center gap-2 px-5 pb-5 pt-2">
        {/* Chart Area */}
        <div className="flex-1 bg-white/70 backdrop-blur rounded-xl p-2 border border-purple-100">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={data} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e8e0f0" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: "#a78bfa" }}
                axisLine={{ stroke: "#e8e0f0" }}
                tickLine={false}
              />
              <YAxis
                domain={[60, 180]}
                ticks={[60, 80, 100, 120, 140, 160, 180]}
                tick={{ fontSize: 11, fill: "#a78bfa" }}
                axisLine={{ stroke: "#e8e0f0" }}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #e8e0f0",
                  boxShadow: "0 4px 16px rgba(168, 139, 250, 0.15)",
                  background: "rgba(255, 255, 255, 0.95)",
                }}
              />
              <Line
                type="monotone"
                dataKey="systolic"
                stroke="#f43f5e"
                strokeWidth={2.5}
                dot={{ r: 4, fill: "#f43f5e", stroke: "#fff", strokeWidth: 2 }}
                activeDot={{ r: 7, fill: "#f43f5e", stroke: "#fff", strokeWidth: 3 }}
              />
              <Line
                type="monotone"
                dataKey="diastolic"
                stroke="#6366f1"
                strokeWidth={2.5}
                dot={{ r: 4, fill: "#6366f1", stroke: "#fff", strokeWidth: 2 }}
                activeDot={{ r: 7, fill: "#6366f1", stroke: "#fff", strokeWidth: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Legend Panel */}
        <div className="w-28 flex flex-col justify-center gap-3 flex-shrink-0">
          {/* Systolic */}
          <div className="bg-white/70 backdrop-blur rounded-lg p-2 border border-rose-100">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="w-2 h-2 rounded-full bg-rose-500 flex-shrink-0" />
              <span className="text-xs font-medium text-gray-600">Systolic</span>
            </div>
            <p className="text-xl font-bold text-gray-900">{latest.systolic}</p>
            <div className="flex items-center gap-1 mt-0.5 -ml-0.5">
              {systolicHigher ? (
                <ArrowUp className="h-3 w-3 text-rose-500 flex-shrink-0" />
              ) : (
                <ArrowDown className="h-3 w-3 text-emerald-500 flex-shrink-0" />
              )}
              <span className="text-[11px] text-gray-400 whitespace-nowrap -ml-1">
                {systolicHigher ? "Higher than average" : "Lower than average"}
              </span>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200" />

          {/* Diastolic */}
          <div className="bg-white/70 backdrop-blur rounded-lg p-2 border border-indigo-100">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0" />
              <span className="text-xs font-medium text-gray-600">Diastolic</span>
            </div>
            <p className="text-xl font-bold text-gray-900">{latest.diastolic}</p>
            <div className="flex items-center gap-1 mt-0.5 -ml-0.5">
              {diastolicLower ? (
                <ArrowDown className="h-3 w-3 text-emerald-500 flex-shrink-0" />
              ) : (
                <ArrowUp className="h-3 w-3 text-rose-500 flex-shrink-0" />
              )}
              <span className="text-[11px] text-gray-400 whitespace-nowrap -ml-1">
                {diastolicLower ? "Lower than average" : "Higher than average"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}