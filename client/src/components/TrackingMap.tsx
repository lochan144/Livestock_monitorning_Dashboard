import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { CowPosition, FarmerPosition } from '@shared/schema';
import farmerIcon from '@assets/generated_images/Farmer_map_marker_icon_37989028.png';
import cowIcon from '@assets/generated_images/Cow_map_marker_icon_0a0642b2.png';

interface TrackingMapProps {
  farmerPosition: FarmerPosition;
  cows: CowPosition[];
  selectedCowId?: number;
  onCowClick?: (cowId: number) => void;
}

export default function TrackingMap({ farmerPosition, cows, selectedCowId, onCowClick }: TrackingMapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [key: string]: L.Marker }>({});
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [farmerPosition.latitude, farmerPosition.longitude],
      zoom: 15,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    mapRef.current = map;

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;

    const farmerIconMarker = L.icon({
      iconUrl: farmerIcon,
      iconSize: [40, 40],
      iconAnchor: [20, 20],
      className: 'farmer-marker',
    });

    if (markersRef.current['farmer']) {
      markersRef.current['farmer'].setLatLng([farmerPosition.latitude, farmerPosition.longitude]);
    } else {
      const marker = L.marker([farmerPosition.latitude, farmerPosition.longitude], {
        icon: farmerIconMarker,
      }).addTo(mapRef.current);
      
      marker.bindPopup('<strong>Your Position</strong><br/>Farmer Location');
      markersRef.current['farmer'] = marker;
    }

    mapRef.current.setView([farmerPosition.latitude, farmerPosition.longitude], mapRef.current.getZoom());
  }, [farmerPosition]);

  useEffect(() => {
    if (!mapRef.current) return;

    const currentCowIds = new Set(cows.map(cow => `cow-${cow.id}`));
    
    Object.keys(markersRef.current).forEach(key => {
      if (key.startsWith('cow-') && !currentCowIds.has(key)) {
        markersRef.current[key].remove();
        delete markersRef.current[key];
      }
    });

    cows.forEach(cow => {
      const cowIconMarker = L.icon({
        iconUrl: cowIcon,
        iconSize: selectedCowId === cow.id ? [48, 48] : [36, 36],
        iconAnchor: selectedCowId === cow.id ? [24, 24] : [18, 18],
        className: selectedCowId === cow.id ? 'cow-marker selected' : 'cow-marker',
      });

      const key = `cow-${cow.id}`;
      
      if (markersRef.current[key]) {
        markersRef.current[key].setLatLng([cow.latitude, cow.longitude]);
        markersRef.current[key].setIcon(cowIconMarker);
      } else {
        const marker = L.marker([cow.latitude, cow.longitude], {
          icon: cowIconMarker,
        }).addTo(mapRef.current!);
        
        marker.bindPopup(`
          <strong>${cow.name}</strong><br/>
          Distance: ${cow.distance.toFixed(0)}m<br/>
          Signal: ${cow.rssi} dBm
        `);
        
        marker.on('click', () => {
          if (onCowClick) {
            onCowClick(cow.id);
          }
        });
        
        markersRef.current[key] = marker;
      }
    });

    const bounds = L.latLngBounds([
      [farmerPosition.latitude, farmerPosition.longitude],
      ...cows.map(cow => [cow.latitude, cow.longitude] as [number, number])
    ]);
    
    if (cows.length > 0) {
      mapRef.current.fitBounds(bounds, { padding: [50, 50], maxZoom: 16 });
    }
  }, [cows, selectedCowId, onCowClick, farmerPosition]);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full rounded-lg"
      data-testid="map-container"
      style={{ minHeight: '400px' }}
    />
  );
}
