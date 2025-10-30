import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Signal, Navigation } from "lucide-react";
import { getCompassDirection, getSignalStrengthLevel } from "@/lib/lora-utils";
import type { CowPosition } from "@shared/schema";

interface CowTrackingCardProps {
  cow: CowPosition;
  selected?: boolean;
  onClick?: () => void;
}

export default function CowTrackingCard({ cow, selected = false, onClick }: CowTrackingCardProps) {
  const signalLevel = getSignalStrengthLevel(cow.rssi);
  const direction = getCompassDirection(cow.bearing);
  
  const signalColors = {
    weak: 'bg-destructive/20 text-destructive-foreground border-destructive',
    medium: 'bg-chart-4/20 text-chart-4 border-chart-4',
    strong: 'bg-primary/20 text-primary-foreground border-primary',
  };

  return (
    <Card 
      className={`p-4 cursor-pointer transition-all duration-300 hover-elevate ${
        selected ? 'ring-2 ring-primary shadow-lg' : ''
      }`}
      onClick={onClick}
      data-testid={`card-cow-${cow.id}`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-accent flex items-center justify-center text-accent-foreground font-mono font-medium">
            {cow.id}
          </div>
          <div>
            <h3 className="font-medium text-sm" data-testid={`text-cow-name-${cow.id}`}>{cow.name}</h3>
            <p className="text-xs text-muted-foreground">
              {new Date(cow.lastUpdate).toLocaleTimeString()}
            </p>
          </div>
        </div>
        <Badge 
          variant="outline" 
          className={`text-xs ${signalColors[signalLevel]} flex items-center gap-1`}
          data-testid={`badge-signal-${cow.id}`}
        >
          <Signal className="w-3 h-3" />
          {signalLevel}
        </Badge>
      </div>

      <div className="space-y-2">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Distance</p>
          <p className="text-2xl font-mono font-medium" data-testid={`text-distance-${cow.id}`}>
            {cow.distance.toFixed(0)} <span className="text-sm text-muted-foreground">m</span>
          </p>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Direction</p>
            <div className="flex items-center gap-2">
              <Navigation className="w-4 h-4 text-primary" style={{ transform: `rotate(${cow.bearing}deg)` }} />
              <p className="font-medium" data-testid={`text-direction-${cow.id}`}>
                {direction} {cow.bearing}°
              </p>
            </div>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">RSSI</p>
            <p className="font-mono text-sm" data-testid={`text-rssi-${cow.id}`}>{cow.rssi} dBm</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
