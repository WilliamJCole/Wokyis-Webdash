import CPUChart from '../CPUChart';

export default function CPUChartExample() {
  const mockData = Array(60).fill(null).map(() => Math.random() * 80 + 10);
  
  return <CPUChart data={mockData} currentUsage={47.3} />;
}
