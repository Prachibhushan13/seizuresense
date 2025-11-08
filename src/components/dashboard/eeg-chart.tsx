"use client"

import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  ReferenceArea,
} from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { EegReading } from "@/lib/data"

type EegChartProps = {
  data: EegReading[]
}

export function EegChart({ data }: EegChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Live EEG Feed</CardTitle>
        <CardDescription>
          Real-time visualization of EEG data. Anomalies are highlighted.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{
                top: 5,
                right: 10,
                left: -20,
                bottom: 0,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
              <XAxis 
                dataKey="time" 
                unit="s" 
                stroke="hsl(var(--muted-foreground))"
                tick={{ fontSize: 12 }}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                tick={{ fontSize: 12 }}
                label={{ value: 'µV', angle: -90, position: 'insideLeft', fill: 'hsl(var(--muted-foreground))' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--background))",
                  borderColor: "hsl(var(--border))",
                }}
                labelStyle={{
                    color: "hsl(var(--foreground))"
                }}
              />
              <Line
                type="monotone"
                dataKey="voltage"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                dot={false}
              />
              <ReferenceArea x1={2.0} x2={3.1} stroke="hsl(var(--destructive) / 0.5)" strokeOpacity={0.3} fill="hsl(var(--destructive) / 0.2)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
