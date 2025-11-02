import NetworkChart from '../NetworkChart';

export default function NetworkChartExample() {
  const mockUpload = Array(60).fill(null).map(() => Math.random() * 5);
  const mockDownload = Array(60).fill(null).map(() => Math.random() * 15);
  
  return (
    <NetworkChart
      uploadData={mockUpload}
      downloadData={mockDownload}
      currentUpload={2.3}
      currentDownload={8.7}
    />
  );
}
