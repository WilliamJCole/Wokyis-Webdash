import { useEffect, useState } from "react";
import { Activity, CircleGauge, HardDrive, Cpu, Wifi, Battery } from "lucide-react";
import StatCard from "@/components/StatCard";
import CPUChart from "@/components/CPUChart";
import MemoryBar from "@/components/MemoryBar";
import DiskDonut from "@/components/DiskDonut";
import NetworkChart from "@/components/NetworkChart";
import BatteryIndicator from "@/components/BatteryIndicator";
import ThemeToggle from "@/components/ThemeToggle";
import { useSystemStats } from "@/hooks/useSystemStats";

export default function Dashboard() {
  const [timestamp, setTimestamp] = useState(new Date());
  const { stats, isConnected } = useSystemStats();

  useEffect(() => {
    const interval = setInterval(() => {
      setTimestamp(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-screen w-screen bg-background flex flex-col overflow-hidden">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-12 items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" data-testid="icon-logo" />
            <span className="text-sm font-semibold" data-testid="text-title">System Monitor</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-muted-foreground tabular-nums" data-testid="text-timestamp">
              {timestamp.toLocaleTimeString()}
            </span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-auto p-6">
        {!stats ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full border-4 border-muted border-t-primary animate-spin mx-auto mb-4"></div>
              <div className="text-sm text-muted-foreground">
                {isConnected ? "Loading system stats..." : "Connecting..."}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-4 max-w-full">
            <StatCard icon={Cpu} label="CPU Usage">
              <CPUChart data={stats.cpu.history} currentUsage={stats.cpu.usage} />
            </StatCard>

            <StatCard icon={CircleGauge} label="Memory">
              <MemoryBar used={stats.memory.used} total={stats.memory.total} />
            </StatCard>

            <StatCard icon={HardDrive} label="Disk Space">
              <DiskDonut used={stats.disk.used} total={stats.disk.total} />
            </StatCard>

            <StatCard icon={Wifi} label="Network">
              <NetworkChart
                uploadData={stats.network.uploadHistory}
                downloadData={stats.network.downloadHistory}
                currentUpload={stats.network.upload}
                currentDownload={stats.network.download}
              />
            </StatCard>

            <StatCard icon={Battery} label="Battery">
              <BatteryIndicator
                percentage={stats.battery.percentage}
                isCharging={stats.battery.isCharging}
                timeRemaining={stats.battery.timeRemaining}
              />
            </StatCard>

            <div className="flex items-center justify-center">
              <div className="text-center">
                <div className="text-xs text-muted-foreground mb-2">Auto-refresh every 2s</div>
                <div className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-muted/50">
                  <div 
                    className={`w-2 h-2 rounded-full ${isConnected ? 'bg-chart-2 animate-pulse' : 'bg-muted-foreground'}`}
                    data-testid="indicator-connection"
                  ></div>
                  <span className="text-xs font-medium" data-testid="text-connection-status">
                    {isConnected ? 'Live' : 'Disconnected'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
