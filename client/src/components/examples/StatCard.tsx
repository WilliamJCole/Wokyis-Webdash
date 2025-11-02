import StatCard from '../StatCard';
import { Cpu } from 'lucide-react';

export default function StatCardExample() {
  return (
    <StatCard icon={Cpu} label="Example Stat">
      <div className="text-2xl font-bold">Sample Content</div>
    </StatCard>
  );
}
