
import { LucideIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon: LucideIcon;
  delay?: number;
}

export default function StatCard({ 
  title, 
  value, 
  change, 
  changeType = 'neutral', 
  icon: Icon,
  delay = 0 
}: StatCardProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div 
      className={`glass-panel rounded-xl p-6 hover-scale transition-all duration-500 ${
        isVisible ? 'animate-fade-in' : 'opacity-0'
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 rounded-lg bg-primary/10">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        {change && (
          <div className={`text-sm font-medium ${
            changeType === 'positive' ? 'text-secondary' :
            changeType === 'negative' ? 'text-destructive' :
            'text-muted-foreground'
          }`}>
            {change}
          </div>
        )}
      </div>
      
      <div>
        <h3 className="text-sm text-muted-foreground mb-1">{title}</h3>
        <p className="text-2xl font-bold tracking-tight">{value}</p>
      </div>
      
      <div className="mt-4 h-1 bg-muted rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000 animate-pulse"
          style={{ width: isVisible ? '75%' : '0%' }}
        />
      </div>
    </div>
  );
}
