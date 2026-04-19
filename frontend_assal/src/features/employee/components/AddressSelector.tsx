/**
 * AddressSelector Component
 * Search/Autocomplete based filtering: City -> Neighborhood
 */

import React, { useState, useEffect, useRef } from 'react';
import { MOROCCAN_CITIES, formatAddress, City, Neighborhood } from '../data/moroccanAddresses';

interface AddressSelectorProps {
  value: string;
  onChange: (address: string) => void;
  label: string;
  placeholder?: string;
  error?: string;
}

export const AddressSelector: React.FC<AddressSelectorProps> = ({
  value,
  onChange,
  label,
  placeholder = 'Search location...',
  error,
}) => {
  // City selection state
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [citySearchQuery, setCitySearchQuery] = useState('');
  const [showCitySuggestions, setShowCitySuggestions] = useState(false);
  const [filteredCities, setFilteredCities] = useState<City[]>([]);

  // Neighborhood selection state
  const [neighborhoodSearchQuery, setNeighborhoodSearchQuery] = useState('');
  const [showNeighborhoodSuggestions, setShowNeighborhoodSuggestions] = useState(false);
  const [filteredNeighborhoods, setFilteredNeighborhoods] = useState<Neighborhood[]>([]);

  const citySuggestionsRef = useRef<HTMLDivElement>(null);
  const neighborhoodSuggestionsRef = useRef<HTMLDivElement>(null);
  const cityContainerRef = useRef<HTMLDivElement>(null);
  const neighborhoodContainerRef = useRef<HTMLDivElement>(null);

  // Filter cities based on search query
  const filterCities = (query: string): City[] => {
    if (!query.trim()) return MOROCCAN_CITIES;
    const lowerQuery = query.toLowerCase();
    return MOROCCAN_CITIES.filter((city) =>
      city.name.toLowerCase().includes(lowerQuery)
    );
  };

  // Filter neighborhoods based on search query
  const filterNeighborhoods = (query: string, city: City): Neighborhood[] => {
    if (!query.trim()) return city.neighborhoods;
    const lowerQuery = query.toLowerCase();
    return city.neighborhoods.filter((neighborhood) =>
      neighborhood.name.toLowerCase().includes(lowerQuery)
    );
  };

  // Update filtered cities when search query changes
  useEffect(() => {
    const filtered = filterCities(citySearchQuery);
    setFilteredCities(filtered);
  }, [citySearchQuery]);

  // Update filtered neighborhoods when search query or selected city changes
  useEffect(() => {
    if (selectedCity) {
      const filtered = filterNeighborhoods(neighborhoodSearchQuery, selectedCity);
      setFilteredNeighborhoods(filtered);
    }
  }, [neighborhoodSearchQuery, selectedCity]);

  // Parse existing address back into city + neighborhood
  useEffect(() => {
    if (value) {
      const parts = value.split(',').map((p) => p.trim());
      if (parts.length === 2) {
        const [neighborhood, city] = parts;
        const matchedCity = MOROCCAN_CITIES.find((c) => c.name === city);
        if (matchedCity) {
          const matchedNeighborhood = matchedCity.neighborhoods.find((n) => n.name === neighborhood);
          if (matchedNeighborhood) {
            setSelectedCity(matchedCity);
            setCitySearchQuery(matchedCity.name);
            setNeighborhoodSearchQuery(matchedNeighborhood.name);
            return;
          }
        }
      }
    }
    setSelectedCity(null);
    setCitySearchQuery('');
    setNeighborhoodSearchQuery('');
  }, [value]);

  // Handle click outside to close suggestions
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (cityContainerRef.current && !cityContainerRef.current.contains(event.target as Node)) {
        setShowCitySuggestions(false);
      }
      if (neighborhoodContainerRef.current && !neighborhoodContainerRef.current.contains(event.target as Node)) {
        setShowNeighborhoodSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCitySelect = (city: City) => {
    setSelectedCity(city);
    setCitySearchQuery(city.name);
    setShowCitySuggestions(false);
    // Reset neighborhood when city changes
    setNeighborhoodSearchQuery('');
    setShowNeighborhoodSuggestions(true); 
    onChange('');
  };

  const handleNeighborhoodSelect = (neighborhood: Neighborhood) => {
    if (selectedCity) {
      setNeighborhoodSearchQuery(neighborhood.name);
      setShowNeighborhoodSuggestions(false);
      const formattedAddress = formatAddress(selectedCity.name, neighborhood.name);
      onChange(formattedAddress);
    }
  };

  const inputClassName =
    'w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#1788ff] focus:ring-2 focus:ring-[#1788ff]/20';

  const errorClassName = 'mt-1 text-xs font-medium text-rose-600';

  const suggestionsContainerClassName =
    'absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-md max-h-48 overflow-y-auto z-10';

  const suggestionItemClassName =
    'px-3 py-2.5 text-sm text-slate-900 hover:bg-slate-100 cursor-pointer border-b border-slate-100 last:border-b-0 transition';

  return (
    <div className="space-y-3">
      <label className="block">
        <span className="mb-1.5 block text-xs font-medium text-slate-700">{label} *</span>

        {/* City Search */}
        <div className="mb-3 relative" ref={cityContainerRef}>
          <label className="block mb-1">
            <span className="text-xs text-slate-600">Step 1: Search City</span>
          </label>
          <input
            type="text"
            value={citySearchQuery}
            onChange={(e) => {
              setCitySearchQuery(e.target.value);
              setShowCitySuggestions(true);
            }}
            onFocus={() => setShowCitySuggestions(true)}
            className={inputClassName}
            placeholder="Type city name (e.g., Casablanca, Fès)..."
          />

          {showCitySuggestions && filteredCities.length > 0 && (
            <div ref={citySuggestionsRef} className={suggestionsContainerClassName}>
              {filteredCities.map((city) => (
                <div
                  key={city.id}
                  className={suggestionItemClassName}
                  onClick={() => handleCitySelect(city)}
                >
                  {city.name}
                </div>
              ))}
            </div>
          )}

          {showCitySuggestions && filteredCities.length === 0 && citySearchQuery.trim() && (
            <div className={suggestionsContainerClassName}>
              <div className="px-3 py-3 text-sm text-slate-500 text-center">
                No cities found matching "{citySearchQuery}"
              </div>
            </div>
          )}
        </div>

        {/* Neighborhood Search */}
        <div className="relative" ref={neighborhoodContainerRef}>
          <label className="block mb-1">
            <span className="text-xs text-slate-600">
              Step 2: Search Neighborhood
              {!selectedCity && <span className="text-slate-400 ml-2">(Select a city first)</span>}
            </span>
          </label>
          <input
            type="text"
            value={neighborhoodSearchQuery}
            onChange={(e) => {
              setNeighborhoodSearchQuery(e.target.value);
              setShowNeighborhoodSuggestions(true);
            }}
            onFocus={() => selectedCity && setShowNeighborhoodSuggestions(true)}
            disabled={!selectedCity}
            className={`${inputClassName} ${!selectedCity ? 'bg-slate-100 text-slate-500 cursor-not-allowed' : ''}`}
            placeholder={selectedCity ? "Type or click to see all neighborhoods..." : "Select a city first"}
          />

          {selectedCity && showNeighborhoodSuggestions && filteredNeighborhoods.length > 0 && (
            <div ref={neighborhoodSuggestionsRef} className={suggestionsContainerClassName}>
              {filteredNeighborhoods.map((neighborhood) => (
                <div
                  key={neighborhood.id}
                  className={suggestionItemClassName}
                  onClick={() => handleNeighborhoodSelect(neighborhood)}
                >
                  {neighborhood.name}
                </div>
              ))}
            </div>
          )}

          {selectedCity && showNeighborhoodSuggestions && filteredNeighborhoods.length === 0 && neighborhoodSearchQuery.trim() && (
            <div className={suggestionsContainerClassName}>
              <div className="px-3 py-3 text-sm text-slate-500 text-center">
                No neighborhoods found matching "{neighborhoodSearchQuery}"
              </div>
            </div>
          )}
        </div>

        {/* Display selected address */}
        {value && (
          <div className="mt-3 p-2.5 bg-slate-50 rounded-lg border border-slate-200">
            <p className="text-xs font-medium text-slate-700 mb-1">Selected Address:</p>
            <p className="text-sm text-slate-900 font-semibold">{value}</p>
            <p className="text-xs text-slate-500 mt-1">
              Want a custom address? You can edit it below.
            </p>
          </div>
        )}

        {/* Custom address input for flexibility */}
        <div className="mt-3">
          <label className="block mb-1">
            <span className="text-xs text-slate-600">Or enter custom address</span>
          </label>
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={inputClassName}
            placeholder={placeholder}
          />
        </div>
      </label>

      {error && <p className={errorClassName}>{error}</p>}
    </div>
  );
};
