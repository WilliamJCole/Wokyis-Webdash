import { useEffect, useState } from "react";
import { Activity, CircleGauge, HardDrive, Cpu, Wifi, Battery } from "lucide-react";
import StatCard from "@/components/StatCard";
import CPUChart from "@/components/CPUChart";
import MemoryBar from "@/components/MemoryBar";
import DiskDonut from "@/components/DiskDonut";
import NetworkChart from "@/components/NetworkChart";
import BatteryIndicator from "@/components/BatteryIndicator";
import ThemeToggle from "@/components/ThemeToggle";

export default function Dashboard() {
  const [timestamp, setTimestamp] = useState(new Date());
  
  const [cpuData, setCpuData] = useState<number[]>(
    Array(60).fill(null).map(() => Math.random() * 30 + 20)
  );
  const [cpuUsage, setCpuUsage] = useState(47.3);
  
  const [memoryUsed, setMemoryUsed] = useState(8.4);
  const [diskUsed] = useState(312);
  
  const [uploadData, setUploadData] = useState<number[]>(
    Array(60).fill(null).map(() => Math.random() * 2)
  );
  const [downloadData, setDownloadData] = useState<number[]>(
    Array(60).fill(null).map(() => Math.random() * 8)
  );
  const [currentUpload, setCurrentUpload] = useState(2.3);
  const [currentDownload, setCurrentDownload] = useState(8.7);
  
  const [batteryPercentage, setBatteryPercentage] = useState(85);
  const [isCharging] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimestamp(new Date());
      
      const newCpuValue = Math.random() * 30 + 20;
      setCpuData(prev => [...prev.slice(1), newCpuValue]);
      setCpuUsage(newCpuValue);
      
      setMemoryUsed(prev => Math.max(6, Math.min(14, prev + (Math.random() - 0.5) * 0.3)));
      
      const newUpload = Math.random() * 5;
      const newDownload = Math.random() * 15;
      setUploadData(prev => [...prev.slice(1), newUpload]);
      setDownloadData(prev => [...prev.slice(1), newDownload]);
      setCurrentUpload(newUpload);
      setCurrentDownload(newDownload);
      
      if (!isCharging) {
        setBatteryPercentage(prev => Math.max(10, prev - 0.05));
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [isCharging]);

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
        <div className="grid grid-cols-3 gap-4 max-w-full">
          <StatCard icon={Cpu} label="CPU Usage">
            <CPUChart data={cpuData} currentUsage={cpuUsage} />
          </StatCard>

          <StatCard icon={CircleGauge} label="Memory">
            <MemoryBar used={memoryUsed} total={16} />
          </StatCard>

          <StatCard icon={HardDrive} label="Disk Space">
            <DiskDonut used={diskUsed} total={500} />
          </StatCard>

          <StatCard icon={Wifi} label="Network">
            <NetworkChart
              uploadData={uploadData}
              downloadData={downloadData}
              currentUpload={currentUpload}
              currentDownload={currentDownload}
            />
          </StatCard>

          <StatCard icon={Battery} label="Battery">
            <BatteryIndicator
              percentage={batteryPercentage}
              isCharging={isCharging}
              timeRemaining={isCharging ? "1:23" : "3:45"}
            />
          </StatCard>

          <div className="flex items-center justify-center">
            <div className="text-center">
              <div className="text-xs text-muted-foreground mb-2">Auto-refresh every 2s</div>
              <div className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-muted/50">
                <div className="w-2 h-2 rounded-full bg-chart-2 animate-pulse"></div>
                <span className="text-xs font-medium">Live</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
