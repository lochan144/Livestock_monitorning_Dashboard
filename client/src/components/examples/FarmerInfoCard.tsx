import FarmerInfoCard from '../FarmerInfoCard';

export default function FarmerInfoCardExample() {
  const mockPosition = {
    latitude: 12.918204083160408,
    longitude: 77.59189980061105,
  };

  return (
    <div className="p-4 max-w-sm">
      <FarmerInfoCard position={mockPosition} />
    </div>
  );
}
