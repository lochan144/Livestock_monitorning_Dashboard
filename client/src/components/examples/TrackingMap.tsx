import TrackingMap from '../TrackingMap';

export default function TrackingMapExample() {
  const farmerPosition = {
    latitude: 12.918204083160408,
    longitude: 77.59189980061105,
  };

  const mockCows = [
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
  ];

  return (
    <div className="w-full h-[500px]">
      <TrackingMap 
        farmerPosition={farmerPosition}
        cows={mockCows}
      />
    </div>
  );
}
