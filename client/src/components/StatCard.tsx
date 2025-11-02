import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  children: React.ReactNode;
}

export default function StatCard({ icon: Icon, label, children }: StatCardProps) {
  return (
    <Card className="p-6 flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Icon className="w-5 h-5 text-muted-foreground" data-testid={`icon-${label.toLowerCase()}`} />
        <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground" data-testid={`label-${label.toLowerCase()}`}>
          {label}
        </span>
      </div>
      {children}
    </Card>
  );
}
