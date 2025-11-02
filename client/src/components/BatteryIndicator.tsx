import { Battery, BatteryCharging, BatteryFull, BatteryLow, BatteryMedium } from "lucide-react";

interface BatteryIndicatorProps {
  percentage?: number;
  isCharging?: boolean;
  timeRemaining?: string;
}

export default function BatteryIndicator({
  percentage = 85,
  isCharging = false,
  timeRemaining = "3:45",
}: BatteryIndicatorProps) {
  const getBatteryIcon = () => {
    if (isCharging) return BatteryCharging;
    if (percentage >= 90) return BatteryFull;
    if (percentage >= 50) return BatteryMedium;
    if (percentage >= 20) return BatteryLow;
    return Battery;
  };

  const Icon = getBatteryIcon();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Icon className="w-12 h-12 text-chart-1" data-testid="icon-battery" />
        <div>
          <div className="text-4xl font-bold tabular-nums" data-testid="text-battery-percentage">
            {percentage}%
          </div>
          <div className="text-xs text-muted-foreground">
            {isCharging ? "Charging" : "On Battery"}
          </div>
        </div>
      </div>
      <div className="h-3 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-chart-1 transition-all duration-300"
          style={{ width: `${percentage}%` }}
          data-testid="progress-battery"
        />
      </div>
      <div className="text-xs text-muted-foreground" data-testid="text-battery-time">
        {isCharging ? `Full in ${timeRemaining}` : `${timeRemaining} remaining`}
      </div>
    </div>
  );
}
