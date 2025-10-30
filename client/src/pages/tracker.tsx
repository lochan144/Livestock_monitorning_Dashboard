import { useState, useEffect, useCallback } from 'react';
import TrackerHeader from '@/components/TrackerHeader';
import TrackingMap from '@/components/TrackingMap';
import CowTrackingCard from '@/components/CowTrackingCard';
import FarmerInfoCard from '@/components/FarmerInfoCard';
import type { CowPosition } from '@shared/schema';
import { 
  FARMER_POSITION, 
  simulateSignalUpdate, 
  calculateDistanceFromRSSI,
  calculateCowPosition 
} from '@/lib/lora-utils';

export default function TrackerPage() {
  const [selectedCowId, setSelectedCowId] = useState<number | undefined>();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [cows, setCows] = useState<CowPosition[]>([
    {
      id: 1,
      name: 'Cow 1',
      rssi: -72,
      bearing: 45,
      distance: 150,
      latitude: 12.919204,
      longitude: 77.592899,
      lastUpdate: new Date(),
    },
    {
      id: 2,
      name: 'Cow 2',
      rssi: -68,
      bearing: 180,
      distance: 200,
      latitude: 12.917204,
      longitude: 77.591899,
      lastUpdate: new Date(),
    },
    {
      id: 3,
      name: 'Cow 3',
      rssi: -80,
      bearing: 270,
      distance: 250,
      latitude: 12.918204,
      longitude: 77.589899,
      lastUpdate: new Date(),
    },
  ]);

  const updateCowPositions = useCallback(() => {
    setIsRefreshing(true);
    
    setCows(prevCows => 
      prevCows.map(cow => {
        const { rssi, bearing } = simulateSignalUpdate(cow.id);
        const distance = calculateDistanceFromRSSI(rssi);
        const position = calculateCowPosition(
          FARMER_POSITION.latitude,
          FARMER_POSITION.longitude,
          bearing,
          distance
        );
        
        return {
          ...cow,
          rssi,
          bearing,
          distance,
          latitude: position.latitude,
          longitude: position.longitude,
          lastUpdate: new Date(),
        };
      })
    );
    
    setTimeout(() => setIsRefreshing(false), 500);
  }, []);

  useEffect(() => {
    const interval = setInterval(updateCowPositions, 5000);
    return () => clearInterval(interval);
  }, [updateCowPositions]);

  return (
    <div className="h-screen flex flex-col">
      <TrackerHeader onRefresh={updateCowPositions} isRefreshing={isRefreshing} />
      
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        <div className="flex-1 lg:w-2/3 p-4">
          <TrackingMap
            farmerPosition={FARMER_POSITION}
            cows={cows}
            selectedCowId={selectedCowId}
            onCowClick={setSelectedCowId}
          />
        </div>

        <div className="lg:w-1/3 p-4 overflow-y-auto space-y-4 bg-muted/30">
          <FarmerInfoCard position={FARMER_POSITION} />
          
          <div className="space-y-3">
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide px-1">
              Tracked Animals ({cows.length})
            </h2>
            {cows.map(cow => (
              <CowTrackingCard
                key={cow.id}
                cow={cow}
                selected={selectedCowId === cow.id}
                onClick={() => setSelectedCowId(cow.id === selectedCowId ? undefined : cow.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
