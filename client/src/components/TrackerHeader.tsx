import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";

interface TrackerHeaderProps {
  onRefresh: () => void;
  isRefreshing?: boolean;
}

export default function TrackerHeader({ onRefresh, isRefreshing = false }: TrackerHeaderProps) {
  return (
    <header className="h-16 border-b bg-card px-4 flex items-center justify-between">
      <div>
        <h1 className="text-xl font-medium">LoRa Animal Tracker</h1>
        <p className="text-xs text-muted-foreground">Real-time Livestock Monitoring</p>
      </div>
      <Button
        variant="outline"
        size="default"
        onClick={onRefresh}
        disabled={isRefreshing}
        data-testid="button-refresh"
        className="gap-2"
      >
        <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
        Refresh
      </Button>
    </header>
  );
}
