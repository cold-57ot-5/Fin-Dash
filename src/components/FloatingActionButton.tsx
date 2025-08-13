
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Plus, TrendingUp, Sparkles, Zap, Settings } from 'lucide-react';

export default function FloatingActionButton() {
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    { icon: TrendingUp, label: 'Quick Trade', color: 'bg-secondary' },
    { icon: Sparkles, label: 'AI Insights', color: 'bg-accent' },
    { icon: Zap, label: 'Auto Rebalance', color: 'bg-primary' },
    { icon: Settings, label: 'Settings', color: 'bg-muted-foreground' },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="mb-4 space-y-3 animate-fade-in">
          {actions.map((action, index) => (
            <div
              key={action.label}
              className="flex items-center gap-3 animate-slide-in-right"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <span className="text-sm font-medium glass-panel px-3 py-1 rounded-full opacity-0 animate-fade-in">
                {action.label}
              </span>
              <Button
                size="icon"
                className={`${action.color} hover:scale-110 transition-all duration-200 shadow-lg hover:shadow-xl`}
                onClick={() => console.log(`${action.label} clicked`)}
              >
                <action.icon className="h-5 w-5" />
              </Button>
            </div>
          ))}
        </div>
      )}
      
      <Button
        size="icon"
        className={`bg-gradient-to-r from-primary to-accent shadow-lg hover:shadow-xl transition-all duration-300 ${
          isOpen ? 'rotate-45' : 'hover:scale-110'
        }`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <Plus className="h-6 w-6" />
      </Button>
    </div>
  );
}
