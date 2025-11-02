import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer } from "ws";
import si from "systeminformation";

interface SystemStats {
  cpu: {
    usage: number;
    history: number[];
  };
  memory: {
    used: number;
    total: number;
  };
  disk: {
    used: number;
    total: number;
  };
  network: {
    upload: number;
    download: number;
    uploadHistory: number[];
    downloadHistory: number[];
  };
  battery: {
    percentage: number;
    isCharging: boolean;
    timeRemaining: string;
  };
}

const cpuHistory: number[] = [];
const uploadHistory: number[] = [];
const downloadHistory: number[] = [];
let previousNetworkStats: { rx: number; tx: number } | null = null;

async function collectSystemStats(): Promise<SystemStats> {
  try {
    const [cpuLoad, memory, fsSize, networkStats, battery] = await Promise.all([
      si.currentLoad(),
      si.mem(),
      si.fsSize(),
      si.networkStats(),
      si.battery(),
    ]);

    const cpuUsage = cpuLoad.currentLoad || 0;
    cpuHistory.push(cpuUsage);
    if (cpuHistory.length > 60) cpuHistory.shift();

    const memoryUsedGB = (memory.active || 0) / (1024 * 1024 * 1024);
    const memoryTotalGB = (memory.total || 0) / (1024 * 1024 * 1024);

    const primaryDisk = fsSize[0] || { used: 0, size: 1 };
    const diskUsedGB = (primaryDisk.used || 0) / (1024 * 1024 * 1024);
    const diskTotalGB = (primaryDisk.size || 1) / (1024 * 1024 * 1024);

    let uploadMBps = 0;
    let downloadMBps = 0;
    
    if (networkStats && networkStats.length > 0) {
      const primaryNet = networkStats[0];
      const currentRx = primaryNet.rx_sec || 0;
      const currentTx = primaryNet.tx_sec || 0;
      
      if (previousNetworkStats) {
        downloadMBps = (currentRx - previousNetworkStats.rx) / (1024 * 1024);
        uploadMBps = (currentTx - previousNetworkStats.tx) / (1024 * 1024);
      }
      
      previousNetworkStats = { rx: currentRx, tx: currentTx };
      
      downloadMBps = Math.max(0, downloadMBps);
      uploadMBps = Math.max(0, uploadMBps);
    }

    uploadHistory.push(uploadMBps);
    downloadHistory.push(downloadMBps);
    if (uploadHistory.length > 60) uploadHistory.shift();
    if (downloadHistory.length > 60) downloadHistory.shift();

    const batteryPercentage = battery.percent !== undefined && battery.percent >= 0 ? battery.percent : 100;
    const isCharging = battery.isCharging || false;
    const timeRemainingMins = battery.timeRemaining || 0;
    const hours = Math.floor(timeRemainingMins / 60);
    const minutes = Math.floor(timeRemainingMins % 60);
    const timeRemaining = `${hours}:${minutes.toString().padStart(2, '0')}`;

    return {
      cpu: {
        usage: cpuUsage,
        history: [...cpuHistory],
      },
      memory: {
        used: memoryUsedGB,
        total: memoryTotalGB,
      },
      disk: {
        used: diskUsedGB,
        total: diskTotalGB,
      },
      network: {
        upload: uploadMBps,
        download: downloadMBps,
        uploadHistory: [...uploadHistory],
        downloadHistory: [...downloadHistory],
      },
      battery: {
        percentage: batteryPercentage,
        isCharging,
        timeRemaining,
      },
    };
  } catch (error) {
    console.error("Error collecting system stats:", error);
    return {
      cpu: { usage: 0, history: [] },
      memory: { used: 0, total: 16 },
      disk: { used: 0, total: 500 },
      network: { upload: 0, download: 0, uploadHistory: [], downloadHistory: [] },
      battery: { percentage: 100, isCharging: false, timeRemaining: "0:00" },
    };
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/stats", async (_req, res) => {
    try {
      const stats = await collectSystemStats();
      res.json(stats);
    } catch (error) {
      console.error("Error in /api/stats:", error);
      res.status(500).json({ error: "Failed to collect system stats" });
    }
  });

  const httpServer = createServer(app);

  const wss = new WebSocketServer({ server: httpServer, path: "/ws" });

  wss.on("connection", (ws) => {
    console.log("WebSocket client connected");

    let interval: NodeJS.Timeout;

    const sendStats = async () => {
      try {
        const stats = await collectSystemStats();
        if (ws.readyState === ws.OPEN) {
          ws.send(JSON.stringify(stats));
        }
      } catch (error) {
        console.error("Error sending stats:", error);
      }
    };

    sendStats();
    interval = setInterval(sendStats, 2000);

    ws.on("close", () => {
      console.log("WebSocket client disconnected");
      clearInterval(interval);
    });

    ws.on("error", (error) => {
      console.error("WebSocket error:", error);
      clearInterval(interval);
    });
  });

  return httpServer;
}
