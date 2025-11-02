import { Line, LineChart, ResponsiveContainer, YAxis } from "recharts";

interface NetworkChartProps {
  uploadData?: number[];
  downloadData?: number[];
  currentUpload?: number;
  currentDownload?: number;
}

export default function NetworkChart({
  uploadData: propUploadData,
  downloadData: propDownloadData,
  currentUpload = 0,
  currentDownload = 0,
}: NetworkChartProps) {
  const data = Array(60).fill(null).map((_, i) => ({
    upload: propUploadData?.[i] ?? 0,
    download: propDownloadData?.[i] ?? 0,
  }));

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="text-xs text-muted-foreground mb-1">Download</div>
          <div className="text-2xl font-bold tabular-nums" data-testid="text-download-speed">
            {currentDownload.toFixed(1)}
          </div>
          <div className="text-xs text-muted-foreground">MB/s</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground mb-1">Upload</div>
          <div className="text-2xl font-bold tabular-nums" data-testid="text-upload-speed">
            {currentUpload.toFixed(1)}
          </div>
          <div className="text-xs text-muted-foreground">MB/s</div>
        </div>
      </div>
      <div className="h-32">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <YAxis hide />
            <Line
              type="monotone"
              dataKey="download"
              stroke="hsl(var(--chart-1))"
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
            <Line
              type="monotone"
              dataKey="upload"
              stroke="hsl(var(--chart-2))"
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="text-xs text-muted-foreground flex gap-3" data-testid="text-network-legend">
        <span className="flex items-center gap-1">
          <span className="w-3 h-0.5 bg-chart-1"></span>
          Download
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-0.5 bg-chart-2"></span>
          Upload
        </span>
      </div>
    </div>
  );
}
