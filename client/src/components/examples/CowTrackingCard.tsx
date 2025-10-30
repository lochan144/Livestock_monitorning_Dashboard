import CowTrackingCard from '../CowTrackingCard';

export default function CowTrackingCardExample() {
  const mockCow = {
    id: 1,
    name: 'Cow 1',
    rssi: -72,
    bearing: 45,
    distance: 150,
    latitude: 12.919,
    longitude: 77.592,
    lastUpdate: new Date(),
  };

  return (
    <div className="p-4 max-w-sm">
      <CowTrackingCard cow={mockCow} />
    </div>
  );
}
