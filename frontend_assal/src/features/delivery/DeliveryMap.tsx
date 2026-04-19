import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, Circle } from 'react-leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useMap } from 'react-leaflet/hooks';
import { Course } from '../../types';
import { LocationPoint } from '../../store/useDeliveryStore';

// Fix for default markers in react-leaflet
delete (Icon.Default.prototype as any)._getIconUrl;
Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const activeMarkerIcon = new Icon({
  iconUrl:
    'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Courier location marker (green)
const courierMarkerIcon = new Icon({
  iconUrl:
    'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const startMarkerIcon = new Icon({
  iconUrl:
    'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-gold.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const destinationMarkerIcon = new Icon({
  iconUrl:
    'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

interface DeliveryMapProps {
  activeCourse: Course | null;
  currentLocation?: LocationPoint | null;
  locationHistory?: LocationPoint[];
}

const MapResizeSync: React.FC = () => {
  const map = useMap();

  React.useEffect(() => {
    const syncSize = () => {
      map.invalidateSize(false);
    };

    // Recalculate tiles/controls after card expand animation settles and on container resize.
    const frameId = window.requestAnimationFrame(syncSize);
    const timeoutId = window.setTimeout(syncSize, 220);

    const observer = new ResizeObserver(() => {
      syncSize();
    });

    observer.observe(map.getContainer());

    const handleWindowResize = () => {
      syncSize();
    };

    window.addEventListener('resize', handleWindowResize);
    window.addEventListener('scroll', handleWindowResize, true);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timeoutId);
      observer.disconnect();
      window.removeEventListener('resize', handleWindowResize);
      window.removeEventListener('scroll', handleWindowResize, true);
    };
  }, [map]);

  return null;
};

export const DeliveryMap: React.FC<DeliveryMapProps> = ({
  activeCourse,
  currentLocation,
  locationHistory = [],
}) => {
  const routeStart: [number, number] =
    activeCourse?.startCoordinates ?? activeCourse?.coordinates ?? [33.5731, -7.5898];
  const routeEnd: [number, number] =
    activeCourse?.destinationCoordinates ?? activeCourse?.coordinates ?? [33.5731, -7.5898];
  const routeLine: [number, number][] = [routeStart, routeEnd];

  // Determine map center: courier location > active course > default
  const center: [number, number] = currentLocation
    ? [currentLocation.latitude, currentLocation.longitude]
    : activeCourse
    ? [
        Number(((routeStart[0] + routeEnd[0]) / 2).toFixed(4)),
        Number(((routeStart[1] + routeEnd[1]) / 2).toFixed(4)),
      ]
    : [33.5731, -7.5898]; // Default to Casablanca

  // Convert location history to polyline format
  const polylinePoints: [number, number][] = locationHistory.map((loc) => [
    loc.latitude,
    loc.longitude,
  ]);

  return (
    <div className="delivery-map-shell h-72 w-full overflow-hidden rounded-lg">
      <MapContainer
        center={center}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
        className="delivery-leaflet-map"
      >
        <MapResizeSync />
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        {/* Show delivery route as polyline */}
        {locationHistory.length > 1 && (
          <Polyline
            positions={polylinePoints}
            color="green"
            weight={3}
            opacity={0.7}
            dashArray="5, 5"
          />
        )}

        {/* Planned route from start city to destination city for selected course */}
        {activeCourse && (
          <>
            <Polyline positions={routeLine} color="#1788FF" weight={4} opacity={0.8} />

            <Marker position={routeStart} icon={startMarkerIcon}>
              <Popup>
                <div>
                  <h3 className="font-semibold">Start</h3>
                  <p>{activeCourse.startCity || 'Start location'}</p>
                  <p className="text-xs text-gray-500">Course: {activeCourse.ref}</p>
                </div>
              </Popup>
            </Marker>

            <Marker
              position={routeEnd}
              icon={activeCourse.status === 'active' ? activeMarkerIcon : destinationMarkerIcon}
            >
              <Popup>
                <div>
                  <h3 className="font-semibold">Destination</h3>
                  <p>{activeCourse.destinationCity || activeCourse.destination}</p>
                  <p>Contact: {activeCourse.contactName}</p>
                  <p>Phone: {activeCourse.phone}</p>
                </div>
              </Popup>
            </Marker>
          </>
        )}

        {/* Show courier's current location */}
        {currentLocation && (
          <>
            <Marker position={[currentLocation.latitude, currentLocation.longitude]} icon={courierMarkerIcon}>
              <Popup>
                <div>
                  <h3 className="font-semibold">Your Location</h3>
                  <p>Latitude: {currentLocation.latitude.toFixed(4)}</p>
                  <p>Longitude: {currentLocation.longitude.toFixed(4)}</p>
                  <p>Accuracy: ±{currentLocation.accuracy.toFixed(0)}m</p>
                  <p className="text-xs text-gray-500">
                    {new Date(currentLocation.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </Popup>
            </Marker>
            {/* Show accuracy circle */}
            <Circle
              center={[currentLocation.latitude, currentLocation.longitude]}
              radius={currentLocation.accuracy}
              color="green"
              fillColor="green"
              fillOpacity={0.1}
              weight={2}
            />
          </>
        )}
      </MapContainer>
    </div>
  );
};

