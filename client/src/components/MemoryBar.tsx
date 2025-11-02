import { Progress } from "@/components/ui/progress";

interface MemoryBarProps {
  used?: number;
  total?: number;
}

export default function MemoryBar({ used = 0, total = 16 }: MemoryBarProps) {
  const percentage = (used / total) * 100;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-baseline gap-2">
        <span className="text-4xl font-bold tabular-nums" data-testid="text-memory-used">
          {used.toFixed(1)}
        </span>
        <span className="text-lg text-muted-foreground">GB</span>
      </div>
      <Progress value={percentage} className="h-3" data-testid="progress-memory" />
      <div className="text-xs text-muted-foreground" data-testid="text-memory-total">
        {percentage.toFixed(1)}% of {total}GB total
      </div>
    </div>
  );
}
