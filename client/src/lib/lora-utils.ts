export const FARMER_POSITION = {
  latitude: 12.918204083160408,
  longitude: 77.59189980061105,
};

export function calculateDistanceFromRSSI(rssi: number): number {
  const txPower = -59;
  const n = 2.7;
  
  if (rssi === 0) {
    return -1;
  }
  
  const ratio = rssi / txPower;
  if (ratio < 1.0) {
    return Math.pow(ratio, 10);
  } else {
    const distance = (0.89976) * Math.pow(ratio, n) + 0.111;
    return Math.max(10, Math.min(500, distance * 100));
  }
}

export function calculateCowPosition(
  farmerLat: number,
  farmerLng: number,
  bearing: number,
  distance: number
): { latitude: number; longitude: number } {
  const earthRadius = 6371000;
  const bearingRad = (bearing * Math.PI) / 180;
  
  const lat1 = (farmerLat * Math.PI) / 180;
  const lng1 = (farmerLng * Math.PI) / 180;
  
  const lat2 = Math.asin(
    Math.sin(lat1) * Math.cos(distance / earthRadius) +
    Math.cos(lat1) * Math.sin(distance / earthRadius) * Math.cos(bearingRad)
  );
  
  const lng2 = lng1 + Math.atan2(
    Math.sin(bearingRad) * Math.sin(distance / earthRadius) * Math.cos(lat1),
    Math.cos(distance / earthRadius) - Math.sin(lat1) * Math.sin(lat2)
  );
  
  return {
    latitude: (lat2 * 180) / Math.PI,
    longitude: (lng2 * 180) / Math.PI,
  };
}

export function getCompassDirection(bearing: number): string {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(bearing / 22.5) % 16;
  return directions[index];
}

export function simulateSignalUpdate(cowId: number): { rssi: number; bearing: number } {
  const rssi = Math.floor(Math.random() * 30) - 85;
  const bearing = Math.floor(Math.random() * 360);
  
  return { rssi, bearing };
}

export function getSignalStrengthLevel(rssi: number): 'weak' | 'medium' | 'strong' {
  if (rssi > -70) return 'strong';
  if (rssi > -80) return 'medium';
  return 'weak';
}
