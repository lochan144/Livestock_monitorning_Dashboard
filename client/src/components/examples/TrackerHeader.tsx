import TrackerHeader from '../TrackerHeader';

export default function TrackerHeaderExample() {
  const handleRefresh = () => {
    console.log('Refresh triggered');
  };

  return (
    <TrackerHeader onRefresh={handleRefresh} />
  );
}
