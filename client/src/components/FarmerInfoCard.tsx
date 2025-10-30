import { Card } from "@/components/ui/card";
import { MapPin } from "lucide-react";
import type { FarmerPosition } from "@shared/schema";

interface FarmerInfoCardProps {
  position: FarmerPosition;
}

export default function FarmerInfoCard({ position }: FarmerInfoCardProps) {
  return (
    <Card className="p-4" data-testid="card-farmer-info">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-md bg-primary flex items-center justify-center">
          <MapPin className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h3 className="font-medium text-sm">Your Position</h3>
          <p className="text-xs text-muted-foreground">NavIC Coordinates</p>
        </div>
      </div>

      <div className="space-y-2">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Latitude</p>
          <p className="font-mono text-sm" data-testid="text-farmer-lat">
            {position.latitude.toFixed(8)}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Longitude</p>
          <p className="font-mono text-sm" data-testid="text-farmer-lng">
            {position.longitude.toFixed(8)}
          </p>
        </div>
      </div>
    </Card>
  );
}
