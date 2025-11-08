"use client";

import * as React from "react";
import { Loader2 } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";
import { getHistory, type HistoryEntry } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";

export function AnalyticsDashboard({ patientId }: { patientId: string }) {
  const [history, setHistory] = React.useState<HistoryEntry[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const { toast } = useToast();

  React.useEffect(() => {
    async function loadHistory() {
      setIsLoading(true);
      try {
        const historyData = await getHistory(patientId);
        setHistory(historyData);
      } catch (error) {
        console.error("Failed to fetch history:", error);
        toast({
          title: "Failed to load analytics",
          description: "Could not retrieve analysis history for charts.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    }
    loadHistory();
  }, [patientId, toast]);

  const chartData = history.map((entry) => ({
    name: new Date(entry.timestamp).toLocaleDateString(),
    epilepsy: entry.probabilities.epilepsy,
    parkinsons: entry.probabilities.parkinsons,
    alzheimers: entry.probabilities.alzheimers,
  })).reverse(); // Reverse to show chronological order

  return (
    <Card>
      <CardHeader>
        <CardTitle>Historical Analysis Trends</CardTitle>
        <CardDescription>
          Probability scores from previous analyses over time.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex h-[400px] items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : chartData.length > 0 ? (
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis
                  dataKey="name"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip
                  cursor={{ fill: "hsl(var(--muted))" }}
                  contentStyle={{
                    backgroundColor: "hsl(var(--background))",
                    borderColor: "hsl(var(--border))",
                  }}
                />
                <Legend />
                <Bar
                  dataKey="epilepsy"
                  fill="hsl(var(--chart-1))"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="parkinsons"
                  fill="hsl(var(--chart-2))"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="alzheimers"
                  fill="hsl(var(--chart-3))"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="flex h-[400px] items-center justify-center text-muted-foreground">
            No data available to display charts. Run an analysis first.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
