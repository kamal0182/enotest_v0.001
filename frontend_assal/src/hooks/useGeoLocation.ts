import { useEffect, useState } from 'react';

export interface GeoLocation {
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: number;
}

interface UseGeoLocationOptions {
  enableHighAccuracy?: boolean;
  timeout?: number;
  maximumAge?: number;
  updateInterval?: number;
}

export const useGeoLocation = (
  enabled: boolean = false,
  options: UseGeoLocationOptions = {}
) => {
  const [location, setLocation] = useState<GeoLocation | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isTracking, setIsTracking] = useState(false);

  const {
    enableHighAccuracy = true,
    timeout = 10000,
    maximumAge = 0,
    updateInterval = 15000, // Update every 15 seconds
  } = options;

  useEffect(() => {
    if (!enabled) {
      setIsTracking(false);
      return;
    }

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    setIsTracking(true);
    setError(null);

    // Request initial location
    const requestLocation = () => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude, accuracy } = position.coords;
          setLocation({
            latitude,
            longitude,
            accuracy,
            timestamp: Date.now(),
          });
          setError(null);
        },
        (err) => {
          let errorMessage = 'Failed to get location';
          if (err.code === err.PERMISSION_DENIED) {
            errorMessage = 'Permission denied. Please allow location access.';
          } else if (err.code === err.POSITION_UNAVAILABLE) {
            errorMessage = 'Position information is unavailable.';
          } else if (err.code === err.TIMEOUT) {
            errorMessage = 'Location request timed out.';
          }
          setError(errorMessage);
        },
        {
          enableHighAccuracy,
          timeout,
          maximumAge,
        }
      );
    };

    // Request location immediately
    requestLocation();

    // Set up interval for periodic updates
    const interval = setInterval(requestLocation, updateInterval);

    return () => {
      clearInterval(interval);
      setIsTracking(false);
    };
  }, [enabled, enableHighAccuracy, timeout, maximumAge, updateInterval]);

  return {
    location,
    error,
    isTracking,
  };
};
