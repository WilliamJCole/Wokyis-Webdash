import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

interface DiskDonutProps {
  used?: number;
  total?: number;
}

export default function DiskDonut({ used = 0, total = 500 }: DiskDonutProps) {
  const free = total - used;
  const percentage = (used / total) * 100;
  
  const data = [
    { name: "Used", value: used },
    { name: "Free", value: free },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-baseline gap-2">
        <span className="text-4xl font-bold tabular-nums" data-testid="text-disk-free">
          {free.toFixed(0)}
        </span>
        <span className="text-lg text-muted-foreground">GB</span>
      </div>
      <div className="h-32 flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={60}
              startAngle={90}
              endAngle={450}
              dataKey="value"
              isAnimationActive={false}
            >
              <Cell fill="hsl(var(--chart-1))" />
              <Cell fill="hsl(var(--muted))" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="text-xs text-muted-foreground" data-testid="text-disk-info">
        {used.toFixed(0)}GB used of {total}GB ({percentage.toFixed(1)}%)
      </div>
    </div>
  );
}
