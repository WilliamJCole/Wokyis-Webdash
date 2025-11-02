import { useEffect, useState } from "react";
import { Line, LineChart, ResponsiveContainer, YAxis } from "recharts";

interface CPUChartProps {
  data?: number[];
  currentUsage?: number;
}

export default function CPUChart({ data: propData, currentUsage: propUsage }: CPUChartProps) {
  const [data, setData] = useState<{ value: number }[]>(
    propData ? propData.map(value => ({ value })) : Array(60).fill({ value: 0 })
  );
  const [currentUsage, setCurrentUsage] = useState(propUsage ?? 0);

  useEffect(() => {
    if (propData !== undefined) {
      setData(propData.map(value => ({ value })));
    }
    if (propUsage !== undefined) {
      setCurrentUsage(propUsage);
    }
  }, [propData, propUsage]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-baseline gap-2">
        <span className="text-4xl font-bold tabular-nums" data-testid="text-cpu-usage">
          {currentUsage.toFixed(1)}%
        </span>
      </div>
      <div className="h-32">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <YAxis domain={[0, 100]} hide />
            <Line
              type="monotone"
              dataKey="value"
              stroke="hsl(var(--chart-1))"
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="text-xs text-muted-foreground" data-testid="text-cpu-info">
        Last 60 seconds
      </div>
    </div>
  );
}
