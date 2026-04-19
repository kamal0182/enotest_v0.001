import React, { useMemo } from 'react';
import { MapContainer, Marker, TileLayer } from 'react-leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Course } from '../../types';

delete (Icon.Default.prototype as { _getIconUrl?: unknown })._getIconUrl;
Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface CourierLocationMiniMapsProps {
  courses: Course[];
}

interface MiniMapEntry {
  id: string;
  label: string;
  coordinates: [number, number];
  count: number;
}

export const CourierLocationMiniMaps: React.FC<CourierLocationMiniMapsProps> = ({ courses }) => {
  const entries = useMemo<MiniMapEntry[]>(() => {
    const counts = new Map<string, MiniMapEntry>();

    courses.forEach((course) => {
      const key = course.destination.trim().toLowerCase();
      const existing = counts.get(key);
      if (existing) {
        existing.count += 1;
        return;
      }

      counts.set(key, {
        id: course.id,
        label: course.destination,
        coordinates: course.coordinates,
        count: 1,
      });
    });

    return Array.from(counts.values()).sort((a, b) => b.count - a.count).slice(0, 4);
  }, [courses]);

  if (entries.length === 0) {
    return null;
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-slate-900">Delivery Locations</h3>
        <p className="text-xs text-slate-500">
          Top delivery cities shown as small maps for quick field awareness.
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {entries.map((entry) => (
          <article key={entry.id} className="rounded-xl border border-slate-200 p-2">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-semibold text-slate-800">{entry.label}</p>
              <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
                {entry.count}
              </span>
            </div>
            <div className="h-32 overflow-hidden rounded-lg">
              <MapContainer
                center={entry.coordinates}
                zoom={10}
                style={{ height: '100%', width: '100%' }}
                dragging={false}
                scrollWheelZoom={false}
                doubleClickZoom={false}
                boxZoom={false}
                keyboard={false}
                zoomControl={false}
                attributionControl={false}
              >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <Marker position={entry.coordinates} />
              </MapContainer>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
