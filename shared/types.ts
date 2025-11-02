export interface SystemStats {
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
